import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcryptjs";
import session from "express-session";
import { loginSchema, registerSchema } from "@shared/schema";
import { insertSubscriberSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Newsletter subscription endpoint
  app.post("/api/subscribe", async (req, res) => {
    try {
      const validatedData = insertSubscriberSchema.parse(req.body);
      
      // Check if email already exists
      const existingSubscriber = await storage.getSubscriberByEmail(validatedData.email);
      if (existingSubscriber) {
        return res.status(400).json({ 
          message: "This email is already subscribed to our royal circle." 
        });
      }

      const subscriber = await storage.createSubscriber(validatedData);
      res.status(201).json({ 
        message: "Welcome to the Royal Circle! You've been successfully subscribed.",
        subscriber: {
          id: subscriber.id,
          name: subscriber.name,
          email: subscriber.email
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid data provided.",
          errors: error.errors
        });
      }
      res.status(500).json({ message: "Failed to subscribe. Please try again." });
    }
  });

  // Get subscribers count for display
  app.get("/api/subscribers/count", async (req, res) => {
    try {
      const subscribers = await storage.getAllSubscribers();
      res.json({ count: subscribers.length });
    } catch (error) {
      res.status(500).json({ message: "Failed to get subscriber count." });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
