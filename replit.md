# Only-U Fans Platform

## Overview
Only-U is a fan platform designed to connect creators and fans through a comprehensive social media application. It integrates Firebase, Supabase, and MongoDB to provide features such as post management, real-time messaging, payment processing, and a ranking system. The platform aims to be a leading space for creator-fan interaction, offering robust tools for content creators to monetize their work and engage with their audience.

## User Preferences
I prefer iterative development with clear communication on changes. Please ask before making major architectural changes or introducing new dependencies. For UI/UX, maintain the consistent pink gradient design. Ensure all interactive elements have `data-testid` attributes for testing purposes.

## System Architecture
The platform is built with a React frontend using Vite, Tailwind CSS for styling, and Framer Motion for animations. Internationalization is handled with i18next (Japanese/English). The backend is Express.js, utilizing MongoDB with Mongoose for data persistence. Firebase is central for user authentication (Firebase Authentication), real-time messaging (Firebase Realtime Database), storage, and Firestore for various data management. Supabase is also integrated, and Cloudinary handles image and video uploads.

**Key Features:**
*   **User Authentication**: Firebase Authentication for secure login/signup.
*   **Messaging**: Real-time communication via Firebase Realtime Database.
*   **Content Management**: Image/video posting, likes, and comments.
*   **Ranking System**: Creator and post rankings.
*   **Payment System**: Subscription and monetization features.
*   **Admin Dashboard**: User management, content moderation, and analytics.
*   **Notification System**: Push and email notifications.
*   **KYC/Identity Verification**: For creator registration.

**UI/UX Decisions:**
*   Consistent use of a pink gradient design for banners, buttons, and badges.
*   Simplified header designs for a cleaner UI.
*   Interactive elements feature smooth animations (scale, hover, pulse).
*   Responsive design for various screen sizes.

**Technical Implementations:**
*   Dynamic data display from Firestore for profiles and posts.
*   Firestore-based follow/unfollow and subscription management.
*   Image/video upload via Cloudinary.
*   Web Share API integration for content sharing.
*   localStorage for managing user-specific read statuses for notifications.
*   Framer Motion Reorder.Group for drag-and-drop functionality in admin interfaces.
*   Optimized swiping with `touch-pan-x`, `snap-x`, and `snap-mandatory` for carousels.

## External Dependencies
*   **Firebase**: Authentication, Realtime Database, Storage, Firestore.
*   **Supabase**: For additional backend services.
*   **MongoDB**: Primary database for the Express.js backend.
*   **Cloudinary**: Image and video upload and management.
*   **React**: Frontend library.
*   **Vite**: Frontend build tool.
*   **Tailwind CSS**: Utility-first CSS framework.
*   **Framer Motion**: Animation library.
*   **i18next**: Internationalization framework.
*   **Headless UI**: Unstyled, accessible UI components.
*   **Express.js**: Backend web application framework.
*   **Mongoose**: MongoDB object data modeling (ODM).

## Recent Changes (2025-10-20)

### Stripe Payment Integration - Subscription Plan Purchases
**Core Features:**
*   Complete Stripe payment integration for subscription plan purchases
*   Backend payment intent endpoint: POST `/api/create-payment-intent`
*   Stripe Elements integration with PaymentElement component
*   Payment status verification (`paymentIntent.status === 'succeeded'`)
*   Firestore persistence for subscription and purchase history

**Payment Flow:**
*   User selects subscription plan (e.g., 高画質プラン - ¥980/month)
*   Payment details modal shows price breakdown (tax-exclusive + 10% consumption tax)
*   Stripe payment form with secure card input via Stripe Elements
*   Real-time payment status checking with proper error handling
*   Success confirmation with automatic Firestore data saving

**Backend Implementation (server/routes.ts):**
*   Stripe SDK initialization with API version `2025-09-30.clover`
*   Payment intent creation with JPY currency (no decimal conversion needed)
*   Metadata tracking (planId, planName)
*   Automatic payment methods enabled
*   Proper error handling with descriptive messages

**Frontend Implementation (HighQualityPlanPage.jsx):**
*   Three-modal flow: Payment Details → Stripe Form → Success
*   PaymentForm component with Elements wrapper
*   Payment verification: Only calls `onSuccess` when `paymentIntent.status === 'succeeded'`
*   Response validation: Checks `response.ok` before proceeding
*   Error display with user-friendly messages

**Firestore Data Structure:**
*   Subscription: `users/{uid}/subscriptions/highQualityPlan`
    *   Fields: planId, planName, price, status, startDate, nextBillingDate
*   Purchase History: `purchases` collection
    *   Fields: userId, planId, planName, amount, currency, status, paymentMethod, createdAt

**UI/UX Design:**
*   Pink-only gradient theme throughout all modals
*   Smooth animations with Framer Motion
*   Loading states during payment processing
*   Success modal with auto-redirect (3 seconds)
*   Comprehensive data-testid attributes:
    *   `button-subscribe`, `button-proceed-payment`
    *   `button-cancel-payment`, `button-confirm-payment`
    *   `modal-payment-details`, `modal-payment-form`, `modal-payment-success`
    *   `container-payment-details`, `container-payment-form`, `container-payment-success`
    *   `form-payment`, `text-error`, `text-total-amount`

**Security & Validation:**
*   Environment variable validation for STRIPE_SECRET_KEY
*   Payment amount validation (must be > 0)
*   Payment intent status verification before success
*   Server-side error messages properly surfaced to frontend
*   No premature success handling (prevents false positives)

### Payment System Implementation - Transfer Request & Fee Calculations
**Core Features:**
*   Complete payment calculation system with accurate fee calculations
*   Early payment option (25.3% + ¥330, processed within 3 business days)
*   Normal payment option (16.5% + ¥330, monthly closing, payment on 5th of next-next month)
*   Transfer fee: ¥330, minimum transfer: ¥10,000
*   Company: 合同会社SIN JAPAN KANAGAWA
*   Available balance = Creator's sales revenue (total from fans)

**Payment Calculations (paymentCalculations.js):**
*   **User Payment**: Base amount + 10% consumption tax + 10% purchase fee
*   **Creator Available Balance**: Total sales revenue from fans (no deductions yet)
*   **Normal Transfer**: 
    *   Platform fee: 15% of request amount
    *   Platform fee tax: 10% of platform fee (1.5% of request amount)
    *   Transfer fee: ¥330
    *   Total deduction: 16.5% + ¥330
    *   Example (¥10,000): ¥1,500 + ¥150 + ¥330 = ¥1,980 → Net: ¥8,020
*   **Early Payment**: 
    *   Platform fee: 15% of request amount
    *   Platform fee tax: 10% of platform fee (1.5% of request amount)
    *   Early payment fee: 8% of request amount
    *   Early payment fee tax: 10% of early payment fee (0.8% of request amount)
    *   Transfer fee: ¥330
    *   Total deduction: 25.3% + ¥330
    *   Example (¥10,000): ¥1,500 + ¥150 + ¥800 + ¥80 + ¥330 = ¥2,860 → Net: ¥7,140
*   **Payment Date Calculation**: 
    *   Normal: Monthly closing, payment on 5th of month after next (adjusts for weekends)
    *   Early: Within 3 business days from request (excludes weekends)

**TransferRequestPage Features:**
*   Two payment type selection (Normal/Early payment)
*   Real-time fee calculation with detailed breakdown
*   Available balance display with gradient background
*   Transfer history with status indicators
*   Validation for minimum transfer amount and available balance
*   Confirmation modal with final fee breakdown
*   Success screen with payment date information
*   Pink gradient design throughout with smooth animations
*   Comprehensive data-testid attributes on all interactive elements:
    *   `button-normal-payment`, `button-early-payment`
    *   `input-amount`, `text-available-balance`
    *   `text-requested-amount`, `text-early-fee`, `text-transfer-fee`, `text-net-amount`
    *   `button-request`, `button-confirm`, `button-cancel-confirm`
    *   `transfer-item-{id}`, `text-bank-{id}`, `text-status-{id}`, `text-type-{id}`

**Technical Implementation:**
*   Guards fee calculations to prevent negative display before user input
*   Uses shouldCalculate flag to show ¥0 for invalid amounts
*   Proper floor rounding for all currency calculations
*   Business day counting for payment date calculation
*   Comprehensive validation with error messages
*   Pink-only gradient design (no blue, green, yellow, or other colors)

### Ranking Page - Creator Tab Enhancements
**Design Improvements:**
*   Removed yellow gradient header background from creator cards
*   Simplified profile image display with pink border accent
*   Redesigned subscription plan box with:
    *   Luxury pink gradient background (`from-pink-500 via-pink-600 to-pink-700`)
    *   Decorative background patterns (blurred white circles for depth)
    *   Pulsing animation on "recommended" badge
    *   Enlarged price display (text-4xl) for better visibility
    *   Eye icon for post count
    *   Hover animation (scale: 1.03, y: -3)

**Functional Improvements:**
*   Added "See More" button (もっと見る):
    *   Translation keys added to ja/en translation files (`seeAll`)
    *   Navigates to GenreNavigationSystem page
*   Implemented follow/unfollow functionality:
    *   State management with `followedCreators` Set
    *   Firestore integration (users/{uid}/following array)
    *   Dynamic button styling based on follow state:
        *   Following: Gray background + UserCheck icon + "フォロー中"
        *   Not following: Pink gradient + UserPlus icon + "フォロー"
    *   Applied to both TopCreatorCard and CreatorListItem
    *   data-testid: `button-follow-${creator.id}`

### Message Page - Real-time Messaging Implementation
**Core Features:**
*   Firebase Realtime Database integration for real-time messaging
*   Conversation list with unread message indicators
*   Real-time message synchronization using `onValue` listeners
*   Message sending with timestamp tracking
*   Automatic scroll to latest messages

**User Management:**
*   Dynamic user fetching from Firestore users collection
*   User data normalization (displayName → name, photoURL → avatar)
*   Two-tab user selection modal:
    *   "フォロー中" (Followed users)
    *   "すべてのユーザー" (All users)
*   Performance optimization: Reuses usersSnapshot to fetch following list
*   Proper fallbacks for missing user information (avatar, name, username)

**Technical Implementation:**
*   Firebase Realtime Database paths:
    *   `userConversations/{uid}` - User's conversation metadata
    *   `messages/{chatId}` - Chat messages
*   UnreadMessagesContext for global unread count management
*   LocalStorage for tracking last read times
*   Conversation sorting by lastMessageTime (descending)
*   Chat creation with bidirectional user conversation data
*   data-testid attributes: `button-send`, `button-tab-followed`, `button-tab-all`, `user-select-${userId}`, etc.

**UI/UX:**
*   Pink gradient theme throughout
*   Smooth animations with Framer Motion
*   Empty states with call-to-action buttons
*   Loading states during message sending
*   Conversation filtering (all/unread)
*   User avatars with fallback initials
*   Verified user badges
*   Online status indicators

### Creator Dashboard - Real Data Integration & Pink-Only Design
**Core Features:**
*   Real-time Firestore data integration for creator statistics
*   Dynamic statistics display (views, likes, followers, earnings, posts, engagement rate)
*   Post performance tracking with real data from Firestore
*   Subscription plan analysis with real subscriber counts
*   Marketing campaign management system

**Data Integration:**
*   Firestore collections: `users/{uid}`, `posts`, `subscriptionPlans`
*   Real-time follower count from user's `followers` array
*   Post statistics aggregation (views, likes, shares, engagement rate)
*   Subscription plan data with subscriber counts and revenue calculations
*   Marketing campaign metrics (budget, spent, reach, engagement)

**Design Implementation:**
*   100% pink-gradient design across all UI elements
*   All status indicators use pink variations (active, paused, completed)
*   Removed all non-pink colors (blue, green, yellow, indigo, purple, gray)
*   Smooth animations with Framer Motion (stagger, hover, scale effects)
*   Gradient backgrounds: `from-pink-X to-pink-Y` pattern throughout
*   Consistent pink theme for cards, buttons, tabs, charts, and status badges

**Technical Implementation:**
*   Single useEffect for data fetching with proper dependencies
*   Loading states during data fetch
*   Error handling for Firestore queries
*   Performance-optimized with memo-friendly derived arrays
*   Tab navigation system (overview, analytics, posts, marketing)
*   data-testid attributes on all interactive elements:
    *   `button-tab-{section}`, `stat-card-{metric}`, `post-item-{id}`
    *   `button-edit-campaign-{id}`, `button-delete-campaign-{id}`, `button-toggle-campaign-{id}`
    *   `campaign-item-{id}`, `plan-item-{planId}`, etc.

**UI Components:**
*   Statistics cards with gradient backgrounds and animated counters
*   Analytics charts (Area chart for revenue, Bar chart for engagement)
*   Post performance grid with real post data
*   Marketing campaign list with progress bars and action buttons
*   Subscription plan analysis with subscriber metrics
*   Profile analytics with detailed breakdowns