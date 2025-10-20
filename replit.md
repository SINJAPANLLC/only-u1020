# Only-U Fans Platform

## Overview
Only-U is a social media platform connecting creators and fans, offering robust tools for content monetization and audience engagement. It features post management, real-time messaging, a comprehensive payment system, and a ranking system, aiming to be a leading platform for creator-fan interaction.

## User Preferences
I prefer iterative development with clear communication on changes. Please ask before making major architectural changes or introducing new dependencies. For UI/UX, maintain the consistent pink gradient design. Ensure all interactive elements have `data-testid` attributes for testing purposes.

## System Architecture
The platform uses a React frontend with Vite, Tailwind CSS, and Framer Motion. Internationalization is handled by i18next. The backend is built with Express.js and MongoDB (Mongoose). Firebase provides user authentication, real-time messaging, and Firestore for data management. Replit Object Storage (Google Cloud Storage-based) handles large-scale video and image uploads, supporting adult content and ACL-based access. Supabase is also integrated for additional backend services.

**Key Features:**
*   **User Authentication**: Secure login and signup.
*   **Messaging**: Real-time communication.
*   **Content Management**: Image/video posting, likes, comments, and subscriber-only content.
*   **Ranking System**: Creator and post rankings.
*   **Payment System**: Subscriptions, monetization, normal and early payment options with Stripe integration.
*   **Admin Dashboard**: Comprehensive management for users, content, revenue, reports, and analytics, featuring a consistent pink gradient design and real-time data updates.
*   **Notification System**: Push and email notifications.
*   **KYC/Identity Verification**: For creator registration.
*   **Creator Dashboard**: Analytics, post performance, and marketing tools.

**UI/UX Decisions:**
*   Consistent pink gradient design across all interactive elements, banners, and buttons.
*   Simplified header designs and smooth animations (scale, hover, pulse).
*   Responsive design and `data-testid` attributes for all interactive elements.
*   Enhanced designs for creator cards and subscription displays.

**Technical Implementations:**
*   Dynamic data display and management from Firestore.
*   **Replit Object Storage** for large-scale video/image uploads with presigned URLs, ACL policies, and adult content support.
*   Web Share API integration and `localStorage` for user-specific data.
*   Framer Motion for drag-and-drop functionality and optimized swiping for carousels.
*   Real-time messaging via Firebase Realtime Database with unread indicators.
*   Comprehensive payment calculations, including platform fees, taxes, and business day calculations.
*   Stripe SDK for secure payment processing.

## External Dependencies
*   **Firebase**: Authentication, Realtime Database, Firestore.
*   **Replit Object Storage**: Large-scale video/image storage (Google Cloud Storage-based) with adult content support.
*   **Supabase**: Additional backend services.
*   **MongoDB**: Primary database.
*   **React**: Frontend library.
*   **Vite**: Frontend build tool.
*   **Tailwind CSS**: Utility-first CSS framework.
*   **Framer Motion**: Animation library.
*   **i18next**: Internationalization framework.
*   **Headless UI**: Unstyled, accessible UI components.
*   **Express.js**: Backend web application framework.
*   **Mongoose**: MongoDB ODM.
*   **Stripe**: Payment processing.
*   **Uppy**: File upload library.

## Recent Changes (October 20, 2025)
*   **Admin Panel Enhancements**:
    - Removed notification bell and settings icons from admin Topbar for cleaner UI
    - Added HomeSliderManagement and TransferRequestManagement to admin sidebar
    - All admin pages use consistent pink gradient design with Framer Motion animations
*   **Featured Pickup Management Enhancement**:
    - Added search functionality to find posts by ID
    - Implemented add/remove functionality for featured posts with Firestore integration
    - Created featuredPickups collection in Firestore with createdAt timestamps
*   **Home Slider Management**:
    - Created HomeSliderManagement.jsx admin page for managing homepage slider images
    - Implemented image upload using Replit Object Storage
    - Backend endpoint `/api/upload-slider-image` for secure image uploads
    - Firestore homeSliders collection for storing slider metadata
    - Updated FeaturedCreators.jsx to load slider images from Firestore
*   **Transfer Request Management**:
    - Created TransferRequestManagement.jsx for managing creator payout requests
    - Approve/reject functionality with financial breakdown display
    - Real-time data updates using Firestore onSnapshot on transferRequests collection
*   **User Authentication Improvements**:
    - Implemented password reset functionality with Firebase sendPasswordResetEmail
    - Added password reset modal with email input and validation
    - Japanese error messages for all authentication errors (login, signup, password reset)
    - User-friendly error messages: "このメールアドレスで登録されたアカウントがありません" instead of "Firebase: Error (auth/network-request-failed)"
*   **Creator Application and Approval System**:
    - Created CreatorRegistrationPage.jsx with comprehensive KYC form (full name, DOB, address, phone, ID upload)
    - Implemented Firestore `creatorApplications` collection to store creator applications with status tracking (pending/approved/rejected)
    - Built backend API endpoints `/api/creator-applications`, `/api/approve-creator-application`, `/api/reject-creator-application`
    - Created admin CreatorApplicationManagement.jsx page for reviewing and approving/rejecting creator applications
    - Added admin sidebar link to creator application management at `/admin/creator-applications`
    - Integrated CreatorContext with Firestore real-time updates for `creatorStatus` field on users collection
    - Implemented conditional UI rendering based on creatorStatus:
      - Creator Dashboard card visible only to approved creators (canCreatePosts)
      - Creator registration button visible only to users with status 'none'
      - Creator-specific features (posts, sales, dashboard, transfer requests) visible only to approved creators
      - Status indicators for pending and rejected applications in LoggedInAccount page
    - BottomNavigationWithCreator conditionally shows create/dashboard icons based on approval status
    - Backend updates user's `creatorStatus` field in Firestore upon admin approval/rejection
    - Rejection includes reason field stored in both creatorApplications and user documents