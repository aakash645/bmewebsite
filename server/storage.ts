import { db } from "./db";
import {
  inquiries,
  announcements,
  type InsertInquiry,
  type InquiryResponse,
  type AnnouncementResponse
} from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<InquiryResponse>;
  getAnnouncements(): Promise<AnnouncementResponse[]>;
  createAnnouncement(announcement: { title: string; content: string }): Promise<AnnouncementResponse>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(inquiry: InsertInquiry): Promise<InquiryResponse> {
    const [created] = await db.insert(inquiries).values(inquiry).returning();
    return created;
  }

  async getAnnouncements(): Promise<AnnouncementResponse[]> {
    return await db.select().from(announcements).orderBy(desc(announcements.date));
  }
  
  async createAnnouncement(announcement: { title: string; content: string }): Promise<AnnouncementResponse> {
    const [created] = await db.insert(announcements).values(announcement).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
