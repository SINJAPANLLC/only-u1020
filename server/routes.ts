import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import Stripe from "stripe";

// Initialize Stripe with secret key from environment variables
// Reference: blueprint:javascript_stripe integration
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-09-30.clover",
});

// In-memory notifications storage (replace with database later)
const notifications: any[] = [];

// In-memory featured pickup storage (replace with database later)
// Seed with initial data for demo
const featuredPickups: any[] = [
  {
    id: '1',
    postId: 'post_1',
    position: 1,
    createdAt: new Date().toISOString(),
    addedBy: 'admin'
  },
  {
    id: '2',
    postId: 'post_2',
    position: 2,
    createdAt: new Date().toISOString(),
    addedBy: 'admin'
  },
  {
    id: '3',
    postId: 'post_3',
    position: 3,
    createdAt: new Date().toISOString(),
    addedBy: 'admin'
  },
  {
    id: '4',
    postId: 'post_4',
    position: 4,
    createdAt: new Date().toISOString(),
    addedBy: 'admin'
  }
];

// Mock post database (in production, this would be Firebase/MongoDB)
const mockPostsDatabase: any = {
  'post_1': {
    id: 'post_1',
    title: "Boing boing",
    duration: "00:06",
    thumbnail: '/genre-1.png',
    userId: 'user_1',
    userName: 'Sakura',
    userAvatar: '/logo192.png',
    userFollowers: 25300,
    likes: 32,
    bookmarks: 19,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    isNew: true
  },
  'post_2': {
    id: 'post_2',
    title: "After groping her I-cup breasts with their lewdly huge areolas and interviewing her...",
    duration: "49:30",
    thumbnail: '/genre-2.png',
    userId: 'user_2',
    userName: 'Big Breasts Academy',
    userAvatar: '/logo192.png',
    userFollowers: 101600,
    likes: 11,
    bookmarks: 11,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    isNew: true
  },
  'post_3': {
    id: 'post_3',
    title: "Obon Limited!! Giveaway!! [Please read carefully to the end] Special price.",
    duration: "Limited",
    thumbnail: '/genre-3.png',
    userId: 'user_3',
    userName: 'Yoga Teacher',
    userAvatar: '/logo192.png',
    userFollowers: 78900,
    likes: 57,
    bookmarks: 50,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    isNew: true
  },
  'post_4': {
    id: 'post_4',
    title: "A short elementary school teacher with big tits came to the room, so I hugged he...",
    duration: "26:31",
    thumbnail: '/genre-1.png',
    userId: 'user_4',
    userName: 'Kei',
    userAvatar: '/logo192.png',
    userFollowers: 45200,
    likes: 111,
    bookmarks: 111,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    isNew: false
  },
  'post_5': {
    id: 'post_5',
    title: "Special limited edition content available now",
    duration: "55:22",
    thumbnail: '/genre-2.png',
    userId: 'user_5',
    userName: 'Premium Creator',
    userAvatar: '/logo192.png',
    userFollowers: 89300,
    likes: 245,
    bookmarks: 198,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    isNew: false
  },
  'post_6': {
    id: 'post_6',
    title: "Exclusive behind the scenes footage",
    duration: "38:45",
    thumbnail: '/genre-3.png',
    userId: 'user_6',
    userName: 'Studio Content',
    userAvatar: '/logo192.png',
    userFollowers: 134500,
    likes: 89,
    bookmarks: 72,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    isNew: false
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes for the application
  app.use(express.json());
  
  // Basic health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", message: "Server is running" });
  });

  // Placeholder for user management routes
  app.get("/api/users", async (_req, res) => {
    res.json({ message: "User routes placeholder - MongoDB connection required" });
  });

  // Placeholder for identity verification routes
  app.get("/api/identity", async (_req, res) => {
    res.json({ message: "Identity routes placeholder - MongoDB connection required" });
  });

  // ===== Notification Management Endpoints =====
  
  // Get all notifications
  app.get("/api/notifications", (_req, res) => {
    res.json(notifications.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  });

  // Get user-specific notifications (for home page)
  app.get("/api/notifications/user", (_req, res) => {
    // Filter for notifications that are sent to all users or system-wide
    const userNotifications = notifications.filter(
      n => n.target === 'all' || n.category === 'admin' || n.type === 'system'
    );
    res.json(userNotifications.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  });

  // Create a new notification (admin only)
  app.post("/api/notifications", (req, res) => {
    const { type, title, message, target, priority, category } = req.body;

    if (!title || !message) {
      return res.status(400).json({ error: "Title and message are required" });
    }

    const newNotification = {
      id: Date.now().toString(),
      type: type || 'system',
      title,
      message,
      target: target || 'all',
      priority: priority || 'medium',
      category: category || 'admin',
      status: 'sent',
      createdAt: new Date().toISOString(),
      sentAt: new Date().toISOString(),
      recipients: target === 'all' ? 1000 : 1, // Mock recipient count
      readCount: 0,
      read: false
    };

    notifications.push(newNotification);
    
    res.status(201).json(newNotification);
  });

  // Delete a notification
  app.delete("/api/notifications/:id", (req, res) => {
    const { id } = req.params;
    const index = notifications.findIndex(n => n.id === id);
    
    if (index === -1) {
      return res.status(404).json({ error: "Notification not found" });
    }

    notifications.splice(index, 1);
    res.json({ message: "Notification deleted successfully" });
  });

  // Mark notification as read
  app.patch("/api/notifications/:id/read", (req, res) => {
    const { id } = req.params;
    const notification = notifications.find(n => n.id === id);
    
    if (!notification) {
      return res.status(404).json({ error: "Notification not found" });
    }

    notification.read = true;
    notification.readCount = (notification.readCount || 0) + 1;
    
    res.json(notification);
  });

  // ===== Featured Pickup Management Endpoints =====

  // Get all posts (for admin selection)
  app.get("/api/posts", (_req, res) => {
    const posts = Object.values(mockPostsDatabase);
    res.json(posts);
  });

  // Get all featured pickups with post details
  app.get("/api/featured-pickup", (_req, res) => {
    const pickupsWithDetails = featuredPickups
      .map(pickup => {
        const post = mockPostsDatabase[pickup.postId];
        if (!post) return null;
        return {
          ...pickup,
          post
        };
      })
      .filter(item => item !== null)
      .sort((a, b) => a.position - b.position);
    
    res.json(pickupsWithDetails);
  });

  // Add a post to featured pickup
  app.post("/api/featured-pickup", (req, res) => {
    const { postId, position } = req.body;

    if (!postId) {
      return res.status(400).json({ error: "Post ID is required" });
    }

    // Check if post already exists in featured pickup
    const existingPickup = featuredPickups.find(p => p.postId === postId);
    if (existingPickup) {
      return res.status(400).json({ error: "Post already in featured pickup" });
    }

    const newPickup = {
      id: Date.now().toString(),
      postId,
      position: position || featuredPickups.length + 1,
      createdAt: new Date().toISOString(),
      addedBy: 'admin' // In production, use actual admin user ID
    };

    featuredPickups.push(newPickup);
    
    res.status(201).json(newPickup);
  });

  // Update featured pickup position
  app.patch("/api/featured-pickup/:id", (req, res) => {
    const { id } = req.params;
    const { position } = req.body;
    
    const pickup = featuredPickups.find(p => p.id === id);
    
    if (!pickup) {
      return res.status(404).json({ error: "Featured pickup not found" });
    }

    if (position !== undefined) {
      pickup.position = position;
    }
    
    res.json(pickup);
  });

  // Reorder featured pickups
  app.patch("/api/featured-pickup/reorder", (req, res) => {
    const { pickupIds } = req.body;
    
    if (!Array.isArray(pickupIds)) {
      return res.status(400).json({ error: "pickupIds must be an array" });
    }

    pickupIds.forEach((id, index) => {
      const pickup = featuredPickups.find(p => p.id === id);
      if (pickup) {
        pickup.position = index + 1;
      }
    });
    
    res.json(featuredPickups.sort((a, b) => a.position - b.position));
  });

  // Delete a featured pickup
  app.delete("/api/featured-pickup/:id", (req, res) => {
    const { id} = req.params;
    const index = featuredPickups.findIndex(p => p.id === id);
    
    if (index === -1) {
      return res.status(404).json({ error: "Featured pickup not found" });
    }

    featuredPickups.splice(index, 1);
    
    // Reorder remaining pickups
    featuredPickups.sort((a, b) => a.position - b.position)
      .forEach((p, i) => p.position = i + 1);
    
    res.json({ message: "Featured pickup deleted successfully" });
  });

  // Stripe payment route for one-time payments (subscription plan purchases)
  // Reference: blueprint:javascript_stripe integration
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, currency = "jpy", planId, planName } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ error: "Invalid amount" });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount), // Amount in yen (no need to multiply by 100 for JPY)
        currency: currency,
        metadata: {
          planId: planId || '',
          planName: planName || '',
        },
        automatic_payment_methods: {
          enabled: true,
        },
      });
      
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Error creating payment intent:", error);
      res
        .status(500)
        .json({ error: "Error creating payment intent: " + error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
