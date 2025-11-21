import type {
  User,
  InsertUser,
  UserRole,
  Church,
  Ministry,
  InsertMinistry,
  Event,
  InsertEvent,
  Volunteer,
  InsertVolunteer,
  Inventory,
  InsertInventory,
  GamificationPoint,
  GamificationAchievement,
  Template,
  InsertTemplate,
  Setlist,
  InsertSetlist,
} from "@shared/schema";
import { randomUUID } from "crypto";
import {
  mockChurch,
  mockUsers,
  mockUserRoles,
  mockMinistries,
  mockEvents,
  mockVolunteers,
  mockInventory,
  mockGamificationPoints,
  mockGamificationAchievements,
  mockTemplates,
  mockSetlists,
} from "./mock-data";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // User Roles
  getUserRoles(userId: string): Promise<UserRole[]>;
  
  // Church
  getChurch(id: string): Promise<Church | undefined>;
  
  // Ministries
  getMinistries(churchId: string): Promise<Ministry[]>;
  getMinistry(id: string): Promise<Ministry | undefined>;
  createMinistry(ministry: InsertMinistry): Promise<Ministry>;
  updateMinistry(id: string, ministry: Partial<InsertMinistry>): Promise<Ministry | undefined>;
  deleteMinistry(id: string): Promise<boolean>;
  
  // Events
  getEvents(churchId: string): Promise<Event[]>;
  getEvent(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined>;
  deleteEvent(id: string): Promise<boolean>;
  
  // Volunteers
  getVolunteers(churchId: string): Promise<Volunteer[]>;
  getVolunteer(id: string): Promise<Volunteer | undefined>;
  createVolunteer(volunteer: InsertVolunteer): Promise<Volunteer>;
  updateVolunteer(id: string, volunteer: Partial<InsertVolunteer>): Promise<Volunteer | undefined>;
  deleteVolunteer(id: string): Promise<boolean>;
  
  // Inventory
  getInventoryItems(churchId: string): Promise<Inventory[]>;
  getInventoryItem(id: string): Promise<Inventory | undefined>;
  createInventoryItem(item: InsertInventory): Promise<Inventory>;
  updateInventoryItem(id: string, item: Partial<InsertInventory>): Promise<Inventory | undefined>;
  deleteInventoryItem(id: string): Promise<boolean>;
  
  // Gamification
  getGamificationPoints(churchId: string): Promise<GamificationPoint[]>;
  getUserGamificationPoints(userId: string): Promise<GamificationPoint | undefined>;
  updateGamificationPoints(userId: string, points: number, level: number): Promise<GamificationPoint>;
  getUserAchievements(userId: string): Promise<GamificationAchievement[]>;
  
  // Templates
  getTemplates(churchId: string): Promise<Template[]>;
  getTemplate(id: string): Promise<Template | undefined>;
  createTemplate(template: InsertTemplate): Promise<Template>;
  updateTemplate(id: string, template: Partial<InsertTemplate>): Promise<Template | undefined>;
  deleteTemplate(id: string): Promise<boolean>;
  
  // Setlists
  getSetlists(churchId: string): Promise<Setlist[]>;
  getSetlist(id: string): Promise<Setlist | undefined>;
  createSetlist(setlist: InsertSetlist): Promise<Setlist>;
  updateSetlist(id: string, setlist: Partial<InsertSetlist>): Promise<Setlist | undefined>;
  deleteSetlist(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private church: Church;
  private users: Map<string, User>;
  private userRoles: Map<string, UserRole>;
  private ministries: Map<string, Ministry>;
  private events: Map<string, Event>;
  private volunteers: Map<string, Volunteer>;
  private inventory: Map<string, Inventory>;
  private gamificationPoints: Map<string, GamificationPoint>;
  private gamificationAchievements: Map<string, GamificationAchievement>;
  private templates: Map<string, Template>;
  private setlists: Map<string, Setlist>;

  constructor() {
    this.church = mockChurch;
    this.users = new Map(mockUsers.map(u => [u.id, u]));
    this.userRoles = new Map(mockUserRoles.map(ur => [ur.id, ur]));
    this.ministries = new Map(mockMinistries.map(m => [m.id, m]));
    this.events = new Map(mockEvents.map(e => [e.id, e]));
    this.volunteers = new Map(mockVolunteers.map(v => [v.id, v]));
    this.inventory = new Map(mockInventory.map(i => [i.id, i]));
    this.gamificationPoints = new Map(mockGamificationPoints.map(gp => [gp.id, gp]));
    this.gamificationAchievements = new Map(mockGamificationAchievements.map(ga => [ga.id, ga]));
    this.templates = new Map(mockTemplates.map(t => [t.id, t]));
    this.setlists = new Map(mockSetlists.map(s => [s.id, s]));
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      created_at: new Date(),
      updated_at: new Date(),
    } as User;
    this.users.set(id, user);
    return user;
  }

  // User Roles
  async getUserRoles(userId: string): Promise<UserRole[]> {
    return Array.from(this.userRoles.values()).filter(ur => ur.user_id === userId);
  }

  // Church
  async getChurch(id: string): Promise<Church | undefined> {
    return id === this.church.id ? this.church : undefined;
  }

  // Ministries
  async getMinistries(churchId: string): Promise<Ministry[]> {
    return Array.from(this.ministries.values()).filter(m => m.church_id === churchId);
  }

  async getMinistry(id: string): Promise<Ministry | undefined> {
    return this.ministries.get(id);
  }

  async createMinistry(insertMinistry: InsertMinistry): Promise<Ministry> {
    const id = randomUUID();
    const ministry: Ministry = {
      ...insertMinistry,
      id,
      created_at: new Date(),
    } as Ministry;
    this.ministries.set(id, ministry);
    return ministry;
  }

  async updateMinistry(id: string, data: Partial<InsertMinistry>): Promise<Ministry | undefined> {
    const ministry = this.ministries.get(id);
    if (!ministry) return undefined;
    
    const updated = { ...ministry, ...data };
    this.ministries.set(id, updated);
    return updated;
  }

  async deleteMinistry(id: string): Promise<boolean> {
    return this.ministries.delete(id);
  }

  // Events
  async getEvents(churchId: string): Promise<Event[]> {
    return Array.from(this.events.values()).filter(e => e.church_id === churchId);
  }

  async getEvent(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const event: Event = {
      ...insertEvent,
      id,
      created_at: new Date(),
    } as Event;
    this.events.set(id, event);
    return event;
  }

  async updateEvent(id: string, data: Partial<InsertEvent>): Promise<Event | undefined> {
    const event = this.events.get(id);
    if (!event) return undefined;
    
    const updated = { ...event, ...data };
    this.events.set(id, updated);
    return updated;
  }

  async deleteEvent(id: string): Promise<boolean> {
    return this.events.delete(id);
  }

  // Volunteers
  async getVolunteers(churchId: string): Promise<Volunteer[]> {
    // Get all volunteers for users in this church
    const churchUsers = Array.from(this.users.values()).filter(u => u.church_id === churchId);
    const churchUserIds = new Set(churchUsers.map(u => u.id));
    return Array.from(this.volunteers.values()).filter(v => churchUserIds.has(v.user_id));
  }

  async getVolunteer(id: string): Promise<Volunteer | undefined> {
    return this.volunteers.get(id);
  }

  async createVolunteer(insertVolunteer: InsertVolunteer): Promise<Volunteer> {
    const id = randomUUID();
    const volunteer: Volunteer = {
      ...insertVolunteer,
      id,
      joined_at: new Date(),
    } as Volunteer;
    this.volunteers.set(id, volunteer);
    return volunteer;
  }

  async updateVolunteer(id: string, data: Partial<InsertVolunteer>): Promise<Volunteer | undefined> {
    const volunteer = this.volunteers.get(id);
    if (!volunteer) return undefined;
    
    const updated = { ...volunteer, ...data };
    this.volunteers.set(id, updated);
    return updated;
  }

  async deleteVolunteer(id: string): Promise<boolean> {
    return this.volunteers.delete(id);
  }

  // Inventory
  async getInventoryItems(churchId: string): Promise<Inventory[]> {
    return Array.from(this.inventory.values()).filter(i => i.church_id === churchId);
  }

  async getInventoryItem(id: string): Promise<Inventory | undefined> {
    return this.inventory.get(id);
  }

  async createInventoryItem(insertItem: InsertInventory): Promise<Inventory> {
    const id = randomUUID();
    const item: Inventory = {
      ...insertItem,
      id,
      last_updated: new Date(),
    } as Inventory;
    this.inventory.set(id, item);
    return item;
  }

  async updateInventoryItem(id: string, data: Partial<InsertInventory>): Promise<Inventory | undefined> {
    const item = this.inventory.get(id);
    if (!item) return undefined;
    
    const updated = { ...item, ...data, last_updated: new Date() };
    this.inventory.set(id, updated);
    return updated;
  }

  async deleteInventoryItem(id: string): Promise<boolean> {
    return this.inventory.delete(id);
  }

  // Gamification
  async getGamificationPoints(churchId: string): Promise<GamificationPoint[]> {
    return Array.from(this.gamificationPoints.values())
      .filter(gp => gp.church_id === churchId)
      .sort((a, b) => b.points - a.points);
  }

  async getUserGamificationPoints(userId: string): Promise<GamificationPoint | undefined> {
    return Array.from(this.gamificationPoints.values()).find(gp => gp.user_id === userId);
  }

  async updateGamificationPoints(userId: string, points: number, level: number): Promise<GamificationPoint> {
    const existing = await this.getUserGamificationPoints(userId);
    
    if (existing) {
      existing.points = points;
      existing.level = level;
      existing.updated_at = new Date();
      return existing;
    } else {
      const id = randomUUID();
      const gp: GamificationPoint = {
        id,
        user_id: userId,
        points,
        level,
        church_id: '1',
        updated_at: new Date(),
      };
      this.gamificationPoints.set(id, gp);
      return gp;
    }
  }

  async getUserAchievements(userId: string): Promise<GamificationAchievement[]> {
    return Array.from(this.gamificationAchievements.values()).filter(ga => ga.user_id === userId);
  }

  // Templates
  async getTemplates(churchId: string): Promise<Template[]> {
    return Array.from(this.templates.values()).filter(t => t.church_id === churchId);
  }

  async getTemplate(id: string): Promise<Template | undefined> {
    return this.templates.get(id);
  }

  async createTemplate(insertTemplate: InsertTemplate): Promise<Template> {
    const id = randomUUID();
    const template: Template = {
      ...insertTemplate,
      id,
      created_at: new Date(),
    } as Template;
    this.templates.set(id, template);
    return template;
  }

  async updateTemplate(id: string, data: Partial<InsertTemplate>): Promise<Template | undefined> {
    const template = this.templates.get(id);
    if (!template) return undefined;
    
    const updated = { ...template, ...data };
    this.templates.set(id, updated);
    return updated;
  }

  async deleteTemplate(id: string): Promise<boolean> {
    return this.templates.delete(id);
  }

  // Setlists
  async getSetlists(churchId: string): Promise<Setlist[]> {
    return Array.from(this.setlists.values()).filter(s => s.church_id === churchId);
  }

  async getSetlist(id: string): Promise<Setlist | undefined> {
    return this.setlists.get(id);
  }

  async createSetlist(insertSetlist: InsertSetlist): Promise<Setlist> {
    const id = randomUUID();
    const setlist: Setlist = {
      ...insertSetlist,
      id,
      created_at: new Date(),
    } as Setlist;
    this.setlists.set(id, setlist);
    return setlist;
  }

  async updateSetlist(id: string, data: Partial<InsertSetlist>): Promise<Setlist | undefined> {
    const setlist = this.setlists.get(id);
    if (!setlist) return undefined;
    
    const updated = { ...setlist, ...data };
    this.setlists.set(id, updated);
    return updated;
  }

  async deleteSetlist(id: string): Promise<boolean> {
    return this.setlists.delete(id);
  }
}

export const storage = new MemStorage();
