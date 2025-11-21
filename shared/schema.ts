import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ============================================
// ENUMS & TYPES
// ============================================

export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'LEADER' | 'VOLUNTEER';
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
export type EventType = 'CULTO' | 'ENSAIO' | 'EVENTO_ESPECIAL' | 'REUNIAO' | 'OUTRO';
export type EventStatus = 'PLANEJADO' | 'CONFIRMADO' | 'CANCELADO' | 'CONCLUIDO';
export type InventoryCategory = 'EQUIPAMENTO' | 'MATERIAL' | 'UNIFORME' | 'OUTRO';

// ============================================
// USERS & AUTH
// ============================================

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  phone: text("phone"),
  photo: text("photo"),
  primary_role: text("primary_role").notNull().$type<Role>(),
  status: text("status").notNull().default('ACTIVE').$type<UserStatus>(),
  church_id: varchar("church_id").notNull(),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
});

export const user_roles = pgTable("user_roles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  user_id: varchar("user_id").notNull(),
  role: text("role").notNull().$type<Role>(),
  ministry_id: varchar("ministry_id"),
  is_primary: boolean("is_primary").notNull().default(false),
});

// ============================================
// CHURCH
// ============================================

export const churches = pgTable("churches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  logo: text("logo"),
  plan_id: text("plan_id").notNull().default('basic'),
  created_at: timestamp("created_at").notNull().defaultNow(),
});

// ============================================
// MINISTRIES
// ============================================

export const ministries = pgTable("ministries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  color: text("color").notNull().default('#5CC9C5'),
  leader_id: varchar("leader_id"),
  church_id: varchar("church_id").notNull(),
  created_at: timestamp("created_at").notNull().defaultNow(),
});

// ============================================
// EVENTS
// ============================================

export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  type: text("type").notNull().$type<EventType>(),
  date: text("date").notNull(),
  start_time: text("start_time").notNull(),
  end_time: text("end_time").notNull(),
  location: text("location").notNull(),
  status: text("status").notNull().default('PLANEJADO').$type<EventStatus>(),
  ministry_id: varchar("ministry_id"),
  church_id: varchar("church_id").notNull(),
  created_at: timestamp("created_at").notNull().defaultNow(),
});

// ============================================
// VOLUNTEERS
// ============================================

export const volunteers = pgTable("volunteers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  user_id: varchar("user_id").notNull(),
  ministry_id: varchar("ministry_id").notNull(),
  position: text("position"),
  availability: text("availability"), // JSON string
  is_active: boolean("is_active").notNull().default(true),
  joined_at: timestamp("joined_at").notNull().defaultNow(),
});

// ============================================
// INVENTORY
// ============================================

export const inventory = pgTable("inventory", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull().$type<InventoryCategory>(),
  quantity: integer("quantity").notNull().default(0),
  min_quantity: integer("min_quantity").notNull().default(0),
  ministry_id: varchar("ministry_id"),
  church_id: varchar("church_id").notNull(),
  last_updated: timestamp("last_updated").notNull().defaultNow(),
});

// ============================================
// GAMIFICATION
// ============================================

export const gamification_points = pgTable("gamification_points", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  user_id: varchar("user_id").notNull(),
  points: integer("points").notNull().default(0),
  level: integer("level").notNull().default(1),
  church_id: varchar("church_id").notNull(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
});

export const gamification_achievements = pgTable("gamification_achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  user_id: varchar("user_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  icon: text("icon"),
  earned_at: timestamp("earned_at").notNull().defaultNow(),
});

// ============================================
// TEMPLATES & SETLISTS
// ============================================

export const templates = pgTable("templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(),
  content: text("content").notNull(), // JSON string
  ministry_id: varchar("ministry_id"),
  church_id: varchar("church_id").notNull(),
  created_at: timestamp("created_at").notNull().defaultNow(),
});

export const setlists = pgTable("setlists", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  event_id: varchar("event_id"),
  songs: text("songs").notNull(), // JSON string
  notes: text("notes"),
  created_by: varchar("created_by").notNull(),
  church_id: varchar("church_id").notNull(),
  created_at: timestamp("created_at").notNull().defaultNow(),
});

// ============================================
// ZOD SCHEMAS
// ============================================

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export const insertMinistrySchema = createInsertSchema(ministries).omit({
  id: true,
  created_at: true,
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  created_at: true,
});

export const insertVolunteerSchema = createInsertSchema(volunteers).omit({
  id: true,
  joined_at: true,
});

export const insertInventorySchema = createInsertSchema(inventory).omit({
  id: true,
  last_updated: true,
});

export const insertTemplateSchema = createInsertSchema(templates).omit({
  id: true,
  created_at: true,
});

export const insertSetlistSchema = createInsertSchema(setlists).omit({
  id: true,
  created_at: true,
});

// ============================================
// TYPESCRIPT TYPES
// ============================================

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type UserRole = typeof user_roles.$inferSelect;

export type Church = typeof churches.$inferSelect;

export type Ministry = typeof ministries.$inferSelect;
export type InsertMinistry = z.infer<typeof insertMinistrySchema>;

export type Event = typeof events.$inferSelect;
export type InsertEvent = z.infer<typeof insertEventSchema>;

export type Volunteer = typeof volunteers.$inferSelect;
export type InsertVolunteer = z.infer<typeof insertVolunteerSchema>;

export type Inventory = typeof inventory.$inferSelect;
export type InsertInventory = z.infer<typeof insertInventorySchema>;

export type GamificationPoint = typeof gamification_points.$inferSelect;
export type GamificationAchievement = typeof gamification_achievements.$inferSelect;

export type Template = typeof templates.$inferSelect;
export type InsertTemplate = z.infer<typeof insertTemplateSchema>;

export type Setlist = typeof setlists.$inferSelect;
export type InsertSetlist = z.infer<typeof insertSetlistSchema>;

// ============================================
// AUTH USER TYPE (with roles)
// ============================================

export interface AuthUser extends Omit<User, 'password'> {
  roles: Role[];
  active_role: Role;
}
