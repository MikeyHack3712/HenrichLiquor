import { users, subscribers, preorders, bottleCodes, codeRedemptions, type User, type InsertUser, type Subscriber, type InsertSubscriber, type Preorder, type InsertPreorder, type BottleCode, type InsertBottleCode, type CodeRedemption, type CodeRedemptionForm } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber>;
  getSubscriberByEmail(email: string): Promise<Subscriber | undefined>;
  getAllSubscribers(): Promise<Subscriber[]>;
  createPreorder(preorder: InsertPreorder): Promise<Preorder>;
  getAllPreorders(): Promise<Preorder[]>;
  getPreordersByEmail(email: string): Promise<Preorder[]>;
  getBottleCodeByCode(code: string): Promise<BottleCode | undefined>;
  redeemBottleCode(code: string, redemptionData: CodeRedemptionForm): Promise<{ success: boolean; prize?: BottleCode; message: string }>;
  createBottleCode(bottleCode: InsertBottleCode): Promise<BottleCode>;
  getUserRedemptions(email: string): Promise<CodeRedemption[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createSubscriber(insertSubscriber: InsertSubscriber): Promise<Subscriber> {
    const [subscriber] = await db
      .insert(subscribers)
      .values(insertSubscriber)
      .returning();
    return subscriber;
  }

  async getSubscriberByEmail(email: string): Promise<Subscriber | undefined> {
    const [subscriber] = await db.select().from(subscribers).where(eq(subscribers.email, email));
    return subscriber || undefined;
  }

  async getAllSubscribers(): Promise<Subscriber[]> {
    return await db.select().from(subscribers);
  }

  async createPreorder(insertPreorder: InsertPreorder): Promise<Preorder> {
    const [preorder] = await db
      .insert(preorders)
      .values(insertPreorder)
      .returning();
    return preorder;
  }

  async getAllPreorders(): Promise<Preorder[]> {
    return await db.select().from(preorders);
  }

  async getPreordersByEmail(email: string): Promise<Preorder[]> {
    return await db.select().from(preorders).where(eq(preorders.email, email));
  }

  async getBottleCodeByCode(code: string): Promise<BottleCode | undefined> {
    const [bottleCode] = await db.select().from(bottleCodes).where(eq(bottleCodes.code, code));
    return bottleCode || undefined;
  }

  async redeemBottleCode(code: string, redemptionData: CodeRedemptionForm): Promise<{ success: boolean; prize?: BottleCode; message: string }> {
    const bottleCode = await this.getBottleCodeByCode(code);
    
    if (!bottleCode) {
      return { success: false, message: "Invalid bottle code. Please check your code and try again." };
    }

    if (bottleCode.isRedeemed) {
      return { success: false, message: "This bottle code has already been redeemed." };
    }

    // Mark the code as redeemed
    const [updatedCode] = await db
      .update(bottleCodes)
      .set({
        isRedeemed: true,
        redeemedBy: redemptionData.email,
        redeemedAt: new Date(),
      })
      .where(eq(bottleCodes.id, bottleCode.id))
      .returning();

    // Create redemption record
    await db.insert(codeRedemptions).values({
      email: redemptionData.email,
      firstName: redemptionData.firstName,
      lastName: redemptionData.lastName,
      bottleCodeId: bottleCode.id,
    });

    return {
      success: true,
      prize: updatedCode,
      message: `Congratulations! You've won: ${bottleCode.prizeValue}`,
    };
  }

  async createBottleCode(bottleCode: InsertBottleCode): Promise<BottleCode> {
    const [newCode] = await db
      .insert(bottleCodes)
      .values(bottleCode)
      .returning();
    return newCode;
  }

  async getUserRedemptions(email: string): Promise<CodeRedemption[]> {
    return await db.select().from(codeRedemptions).where(eq(codeRedemptions.email, email));
  }
}

export const storage = new DatabaseStorage();
