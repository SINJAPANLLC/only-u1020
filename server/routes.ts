import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";

// In-memory notifications storage (replace with database later)
const notifications: any[] = [];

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

  const httpServer = createServer(app);

  return httpServer;
}
