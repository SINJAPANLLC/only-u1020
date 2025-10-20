# Only-U Fans Platform

## Overview
Only-U is a fan platform designed to connect creators and fans through a comprehensive social media application. It provides features such as post management, real-time messaging, payment processing, and a ranking system. The platform aims to be a leading space for creator-fan interaction, offering robust tools for content creators to monetize their work and engage with their audience.

## User Preferences
I prefer iterative development with clear communication on changes. Please ask before making major architectural changes or introducing new dependencies. For UI/UX, maintain the consistent pink gradient design. Ensure all interactive elements have `data-testid` attributes for testing purposes.

## System Architecture
The platform utilizes a React frontend with Vite, Tailwind CSS for styling, and Framer Motion for animations. Internationalization is handled with i18next. The backend is Express.js, using MongoDB with Mongoose for data persistence. Firebase is used for user authentication, real-time messaging, and Firestore for various data management. **Replit Object Storage** (Google Cloud Storage-based) handles large-scale video and image uploads with ACL-based access control - supporting adult content and high-capacity storage needs. Supabase is also integrated for additional backend services.

**Key Features:**
*   **User Authentication**: Secure login/signup.
*   **Messaging**: Real-time communication.
*   **Content Management**: Image/video posting, likes, comments.
*   **Ranking System**: Creator and post rankings.
*   **Payment System**: Subscription, monetization, transfer requests (Normal and Early payment options with specific fee structures), and Stripe integration for subscription purchases.
*   **Admin Dashboard**: User management, content moderation, analytics.
*   **Notification System**: Push and email notifications.
*   **KYC/Identity Verification**: For creator registration.
*   **Creator Dashboard**: Real-time analytics, post performance, subscription plan analysis, and marketing campaign management.

**UI/UX Decisions:**
*   Consistent use of a pink gradient design for all interactive elements, banners, buttons, and badges.
*   Simplified header designs for a cleaner UI.
*   Interactive elements feature smooth animations (scale, hover, pulse).
*   Responsive design for various screen sizes.
*   All interactive elements include `data-testid` attributes for testing.
*   Enhanced design for creator cards and subscription plan displays with luxury pink gradients and decorative patterns.

**Technical Implementations:**
*   Dynamic data display from Firestore for profiles and posts.
*   Firestore-based follow/unfollow and subscription management.
*   **Replit Object Storage for large-scale video/image uploads** with presigned URLs, ACL policies, and adult content support.
*   Web Share API integration for content sharing.
*   `localStorage` for managing user-specific read statuses for notifications.
*   Framer Motion `Reorder.Group` for drag-and-drop functionality in admin interfaces.
*   Optimized swiping with `touch-pan-x`, `snap-x`, and `snap-mandatory` for carousels.
*   Real-time messaging via Firebase Realtime Database with unread message indicators and automatic scroll.
*   Comprehensive payment calculations including platform fees, taxes, and transfer fees for both Normal and Early payment options, with business day calculations for payment dates.
*   Stripe SDK integration for secure payment intent creation and processing.
*   Object Storage with ACL (Access Control List) for subscriber-only content access.

## External Dependencies
*   **Firebase**: Authentication, Realtime Database, Firestore.
*   **Replit Object Storage**: Large-scale video/image storage (Google Cloud Storage-based) with adult content support.
*   **Supabase**: Additional backend services.
*   **MongoDB**: Primary database for the Express.js backend.
*   **React**: Frontend library.
*   **Vite**: Frontend build tool.
*   **Tailwind CSS**: Utility-first CSS framework.
*   **Framer Motion**: Animation library.
*   **i18next**: Internationalization framework.
*   **Headless UI**: Unstyled, accessible UI components.
*   **Express.js**: Backend web application framework.
*   **Mongoose**: MongoDB object data modeling (ODM).
*   **Stripe**: Payment processing for subscriptions.
*   **Uppy**: File upload library for Object Storage integration.

## Recent Changes (October 20, 2025)
*   **Migrated to Replit Object Storage**: Replaced Firebase Storage with Replit Object Storage (Google Cloud Storage) for adult content-compatible, large-scale video and image hosting.
*   **Implemented ACL System**: Created Object ACL framework for subscriber-only content access control with Firestore-based subscription verification.
*   **Added ObjectUploader Component**: Built reusable upload component supporting large files (up to 500MB) with progress tracking.
*   **Backend Endpoints**: Added `/api/objects/upload`, `/api/content/upload-complete`, `/objects/*` routes with Firebase Authentication.
*   **Environment Variables**: Set up `DEFAULT_OBJECT_STORAGE_BUCKET_ID`, `PUBLIC_OBJECT_SEARCH_PATHS`, `PRIVATE_OBJECT_DIR`.
*   **Fixed Uppy v5.x Integration**: Corrected CSS import paths from `dist/style.css` to `css/style.css`.
*   **Firebase Admin SDK Initialization**: Created `server/firebase.ts` singleton module for centralized Firebase Admin SDK initialization.
*   **Enhanced Security**: 
    - Implemented `AuthenticationError` class for proper 401 error handling
    - All Object Storage endpoints require Firebase Bearer token authentication
    - Subscriber access verification queries Firestore `subscriptions` collection with `status == 'active'` check
*   **Path Normalization Fix**: Updated `getObjectEntityUploadURL()` to store files directly in `${privateDir}/` without `/uploads/` subdirectory for consistent ACL metadata binding.
*   **Firestore Metadata Persistence**: `/api/content/upload-complete` now saves both normalized path (`/objects/<uuid>`) and actual storage path (`gs://bucket/path`) to Firestore `content_uploads` collection.
*   **Exclusive Content Feature**: Implemented subscriber-only content system:
    - Added "限定コンテンツ（サブスク限定）" toggle in CreatePostPage for creators to mark posts as exclusive
    - Posts save `visibility: 'public' | 'private'` and `isExclusiveContent` fields to Firestore
    - Public posts (samples) appear in feed; private posts (exclusive content) require active subscription
    - Feed now filters to show only `visibility == 'public'` posts
    - Profile pages display all posts with `visibility` field for future UI indicators
    - Backend `/api/content/upload-complete` accepts optional `aclRules` for subscriber-only ACL policies
*   **Admin Dashboard Redesign**: Completely redesigned admin dashboard with pink gradient design and real-time Firestore integration:
    - Implemented full pink gradient color scheme (removed all blue, purple, green, yellow colors)
    - Added Framer Motion animations: count-up numbers, fade-in effects, hover animations, rotating decorative elements
    - Integrated real-time Firestore listeners using `onSnapshot` for live statistics updates
    - Real-time monitoring of users, posts, views, likes, and comments
    - Fixed Firestore Timestamp handling with `convertTimestamp()` helper using `.toDate()` method
    - Display recent activities (user registrations, post creations) with proper timestamp formatting
    - Animated statistics cards with gradient backgrounds and pulsing effects
    - Automatic data refresh with visual loading states
    - Added `data-testid` attributes for all interactive elements
*   **AdminLoginPage Enhancement**: Upgraded admin login page with pink gradient design and animations:
    - Full pink gradient redesign matching platform design language
    - Framer Motion animations for logo, form elements, and background
    - Animated decorative elements (sparkles, crown) with rotation and floating effects
    - Smooth hover and focus animations on input fields
    - Loading state animation during authentication
    - Admin credentials: info@sinjapan.jp / Kazuya8008
    - Added `data-testid` attributes for testing
*   **Security Enhancements (Pre-Deployment)**:
    - **Admin Authentication Security**: 
        - HttpOnly cookies for XSS protection (not accessible via JavaScript)
        - HMAC-SHA256 signed session tokens (cryptographically secure, forgery-resistant)
        - Backend API endpoints `/api/admin/login`, `/api/admin/verify`, and `/api/admin/logout`
        - Session cookies with secure flags: `httpOnly: true`, `sameSite: 'strict'`, `secure: true` (production only)
        - Session tokens with 24-hour expiration, signature verification on every request
        - SESSION_SECRET environment variable required for secure token signing
        - Admin credentials configurable via environment variables (ADMIN_EMAIL, ADMIN_PASSWORD)
    - **HTTP Security Headers**: 
        - Helmet middleware with environment-aware CSP directives
        - Production CSP: strict `script-src` without `'unsafe-inline'`/`'unsafe-eval'`
        - Development CSP: allows `'unsafe-eval'` for Vite HMR only
        - CSP directives: restrictive script-src, style-src, img-src, connect-src, frame-src
    - **Rate Limiting**: 
        - API endpoints: 100 requests per 15 minutes per IP
        - Admin endpoints: 10 requests per 15 minutes per IP (stricter limits)
        - Trust proxy configuration for accurate IP identification behind reverse proxy
    - **Payment Security**: 
        - Maximum payment amount validation (¥100,000 limit)
        - Currency validation (JPY only)
        - Input sanitization for all payment parameters
    - **Request Size Limits**: Limited JSON/URL-encoded payloads to 10MB to prevent DoS attacks
    - **Protected Admin Routes**: All admin endpoints require HttpOnly cookie authentication with HMAC signature verification
    - **Global Error Boundary**: React ErrorBoundary component for graceful error handling in production
*   **Admin Panel Complete Redesign (October 20, 2025)**:
    - All 21 admin pages updated with unified pink gradient design system
    - AdminPageContainer component system: AdminPageHeader, AdminStatsCard, AdminContentCard, AdminTableContainer, AdminEmptyState, AdminLoadingState
    - Framer Motion animations throughout (fade-in, slide, count-up numbers with AnimatedNumber component)
    - Real-time Firestore integration for Dashboard, UserManagement, PostManagement, RevenueManagement, ReportManagement
    - Consistent hover effects (hover:bg-pink-50) and gradient backgrounds (from-pink-500 to-pink-600)
    - All pages: Dashboard, UserManagement, PostManagement, RevenueManagement, ReportManagement, Creators, KYCManagement, FeaturedPickupManagement, EmailNotificationManagement, PushNotificationManagement, AnalyticsDashboard, ABTesting, CustomerFeedback, KPIDashboard, NotificationManagement, PDCAManagement, Posts, Reports, Sales, Users, Verification
*   **Admin Session Management Improvements (October 20, 2025)**:
    - Fixed automatic logout issue by improving AdminLayout.jsx authentication logic
    - useEffect dependency array fixed to prevent unnecessary re-authentication on navigation
    - Added periodic session validation (every 5 minutes) to detect expired sessions
    - Implemented `replace: true` navigation for login/logout to prevent browser back button issues
    - Session cookies remain valid for 24 hours with proper HttpOnly security
*   **Admin Panel CRUD Operations Implementation (October 20, 2025)**:
    - **UserManagement**: BAN/UNBAN functionality with Firestore updateDoc, user deletion with deleteDoc, BAN reason modal
    - **PostManagement**: Visibility toggle (public/private), post deletion with confirmation modal
    - **KYCManagement**: Full Firestore integration with kycApplications collection, approve/reject functionality updating both kycApplications and users collections, detailed information modal
    - **ReportManagement**: Resolve/reject functionality with Firestore updateDoc, detailed report modal with content information
    - **EmailNotificationManagement**: Email creation form (subject, body, recipient selection), Firestore emailNotifications collection, send/delete functionality
    - **PushNotificationManagement**: Push notification creation form (title, message, recipient selection), Firestore pushNotifications collection, send/delete functionality
    - All operations include toast notifications, error handling, confirmation modals, and data-testid attributes
    - Real-time data updates using Firestore onSnapshot listeners across all admin pages