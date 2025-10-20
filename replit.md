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