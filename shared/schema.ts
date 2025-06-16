import { pgTable, text, serial, timestamp, integer, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  subscribedAt: timestamp("subscribed_at").defaultNow().notNull(),
});

export const preorders = pgTable("preorders", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  quantity: integer("quantity").notNull(),
  shippingAddress: text("shipping_address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  zipCode: text("zip_code").notNull(),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const bottleCodes = pgTable("bottle_codes", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  prizeType: text("prize_type").notNull(), // 'discount', 'merchandise', 'grand_prize', 'no_prize'
  prizeValue: text("prize_value").notNull(), // '20% off', 'Free T-shirt', 'VIP Experience', 'Better luck next time'
  prizeDescription: text("prize_description"),
  isRedeemed: boolean("is_redeemed").notNull().default(false),
  redeemedBy: text("redeemed_by"), // email of redeemer
  redeemedAt: timestamp("redeemed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const codeRedemptions = pgTable("code_redemptions", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  bottleCodeId: integer("bottle_code_id").references(() => bottleCodes.id).notNull(),
  redeemedAt: timestamp("redeemed_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = insertUserSchema.extend({
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const insertSubscriberSchema = createInsertSchema(subscribers).pick({
  name: true,
  email: true,
});

export const insertPreorderSchema = createInsertSchema(preorders).omit({
  id: true,
  status: true,
  createdAt: true,
  totalAmount: true, // Calculated server-side
});

export const insertBottleCodeSchema = createInsertSchema(bottleCodes).omit({
  id: true,
  isRedeemed: true,
  redeemedBy: true,
  redeemedAt: true,
  createdAt: true,
});

export const codeRedemptionSchema = z.object({
  code: z.string().min(1, "Please enter a bottle code"),
  email: z.string().email("Please enter a valid email address"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertSubscriber = z.infer<typeof insertSubscriberSchema>;
export type Subscriber = typeof subscribers.$inferSelect;
export type InsertPreorder = z.infer<typeof insertPreorderSchema>;
export type Preorder = typeof preorders.$inferSelect;
export type InsertBottleCode = z.infer<typeof insertBottleCodeSchema>;
export type BottleCode = typeof bottleCodes.$inferSelect;
export type CodeRedemption = typeof codeRedemptions.$inferSelect;
export type CodeRedemptionForm = z.infer<typeof codeRedemptionSchema>;
