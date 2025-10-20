# Only-U Fans Platform

## Overview
Only-U is a fan platform designed to connect creators and fans through a comprehensive social media application. It provides features such as post management, real-time messaging, payment processing, and a ranking system. The platform aims to be a leading space for creator-fan interaction, offering robust tools for content creators to monetize their work and engage with their audience.

## User Preferences
I prefer iterative development with clear communication on changes. Please ask before making major architectural changes or introducing new dependencies. For UI/UX, maintain the consistent pink gradient design. Ensure all interactive elements have `data-testid` attributes for testing purposes.

## System Architecture
The platform utilizes a React frontend with Vite, Tailwind CSS for styling, and Framer Motion for animations. Internationalization is handled with i18next. The backend is Express.js, using MongoDB with Mongoose for data persistence. Firebase is used for user authentication, real-time messaging, storage, and Firestore for various data management. Supabase is also integrated, and Cloudinary manages image and video uploads.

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
*   Image/video upload via Cloudinary.
*   Web Share API integration for content sharing.
*   `localStorage` for managing user-specific read statuses for notifications.
*   Framer Motion `Reorder.Group` for drag-and-drop functionality in admin interfaces.
*   Optimized swiping with `touch-pan-x`, `snap-x`, and `snap-mandatory` for carousels.
*   Real-time messaging via Firebase Realtime Database with unread message indicators and automatic scroll.
*   Comprehensive payment calculations including platform fees, taxes, and transfer fees for both Normal and Early payment options, with business day calculations for payment dates.
*   Stripe SDK integration for secure payment intent creation and processing.

## External Dependencies
*   **Firebase**: Authentication, Realtime Database, Storage, Firestore.
*   **Supabase**: Additional backend services.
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
*   **Stripe**: Payment processing for subscriptions.