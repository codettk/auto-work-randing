import { pgTable, serial, varchar, text, timestamp } from "drizzle-orm/pg-core";

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  contact: varchar("contact", { length: 200 }).notNull(),
  channel: varchar("channel", { length: 50 }).default("이메일"),
  hasPlan: varchar("has_plan", { length: 50 }).default("없음"),
  problem: text("problem").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type NewInquiry = typeof inquiries.$inferInsert;
