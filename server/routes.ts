import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcryptjs";
import session from "express-session";
import ConnectPgSimple from "connect-pg-simple";
import { pool } from "./db";
import { loginSchema, registerSchema } from "@shared/schema";
import { insertSubscriberSchema, insertPreorderSchema, codeRedemptionSchema } from "@shared/schema";
import { z } from "zod";

// Extend Express Request type to include session
declare module 'express-session' {
  interface SessionData {
    userId?: number;
  }
}

// Middleware to check if user is authenticated
const requireAuth = (req: any, res: any, next: any) => {
  if (req.session?.userId) {
    next();
  } else {
    res.status(401).json({ message: "Authentication required" });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Configure PostgreSQL session store
  const PgSession = ConnectPgSimple(session);
  
  // Session configuration with PostgreSQL storage
  app.use(session({
    store: new PgSession({
      pool: pool,
      tableName: 'session',
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET || 'henrich-liquor-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      sameSite: 'lax',
    },
  }));
  // Register endpoint
  app.post("/api/auth/register", async (req, res) => {
    try {
      const validatedData = registerSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists with this email" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(validatedData.password, 12);
      
      // Create user
      const { confirmPassword, ...userData } = validatedData;
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });

      // Set session
      (req as any).session.userId = user.id;
      
      // Return user without password
      const { password, ...userWithoutPassword } = user;
      res.status(201).json({
        message: "Account created successfully",
        user: userWithoutPassword,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors[0].message });
      }
      res.status(500).json({ message: "Registration failed" });
    }
  });

  // Login endpoint
  app.post("/api/auth/login", async (req, res) => {
    try {
      const validatedData = loginSchema.parse(req.body);
      
      // Find user
      const user = await storage.getUserByEmail(validatedData.email);
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(validatedData.password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      // Set session
      (req as any).session.userId = user.id;
      
      // Return user without password
      const { password, ...userWithoutPassword } = user;
      res.json({
        message: "Login successful",
        user: userWithoutPassword,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors[0].message });
      }
      res.status(500).json({ message: "Login failed" });
    }
  });

  // Logout endpoint
  app.post("/api/auth/logout", (req: any, res) => {
    req.session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  // Get current user endpoint
  app.get("/api/auth/me", requireAuth, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const { password, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      res.status(500).json({ message: "Failed to get user" });
    }
  });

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

  // Get subscribers count for display with caching
  let subscriberCountCache: { count: number; lastUpdated: number } | null = null;
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
  
  app.get("/api/subscribers/count", async (req, res) => {
    try {
      const now = Date.now();
      
      // Return cached data if still valid
      if (subscriberCountCache && (now - subscriberCountCache.lastUpdated) < CACHE_DURATION) {
        return res.json({ count: subscriberCountCache.count });
      }
      
      // Fetch fresh data and update cache
      const subscribers = await storage.getAllSubscribers();
      const count = subscribers.length;
      subscriberCountCache = { count, lastUpdated: now };
      
      res.json({ count });
    } catch (error) {
      res.status(500).json({ message: "Failed to get subscriber count." });
    }
  });

  // Preorder endpoint
  app.post("/api/preorders", async (req, res) => {
    try {
      const validatedData = insertPreorderSchema.parse(req.body);
      
      // Calculate total amount based on quantity
      const basePrice = 49.99;
      const totalAmount = (basePrice * validatedData.quantity).toFixed(2);
      
      const preorderData = {
        ...validatedData,
        totalAmount: totalAmount,
      };
      
      const preorder = await storage.createPreorder(preorderData);
      res.status(201).json({ 
        message: "Preorder confirmed! Welcome to the Royal Circle.",
        preorder: {
          id: preorder.id,
          firstName: preorder.firstName,
          lastName: preorder.lastName,
          email: preorder.email,
          quantity: preorder.quantity,
          totalAmount: preorder.totalAmount,
          status: preorder.status
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid data provided.",
          errors: error.errors
        });
      }
      res.status(500).json({ message: "Failed to process preorder. Please try again." });
    }
  });

  // Get preorders for admin (optional)
  app.get("/api/preorders", async (req, res) => {
    try {
      const preorders = await storage.getAllPreorders();
      res.json({ preorders });
    } catch (error) {
      res.status(500).json({ message: "Failed to get preorders." });
    }
  });

  // Bottle code redemption endpoint
  app.post("/api/bottle-codes/redeem", async (req, res) => {
    try {
      const validatedData = codeRedemptionSchema.parse(req.body);
      
      const result = await storage.redeemBottleCode(validatedData.code, validatedData);
      
      if (result.success) {
        res.status(200).json({
          success: true,
          message: result.message,
          prize: {
            type: result.prize?.prizeType,
            value: result.prize?.prizeValue,
            description: result.prize?.prizeDescription
          }
        });
      } else {
        res.status(400).json({
          success: false,
          message: result.message
        });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false,
          message: "Please fill in all required fields correctly.",
          errors: error.errors
        });
      }
      res.status(500).json({ 
        success: false,
        message: "Failed to process bottle code. Please try again." 
      });
    }
  });

  // Get user's redemption history
  app.get("/api/bottle-codes/redemptions/:email", async (req, res) => {
    try {
      const { email } = req.params;
      const redemptions = await storage.getUserRedemptions(email);
      res.json({ redemptions });
    } catch (error) {
      res.status(500).json({ message: "Failed to get redemption history." });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
