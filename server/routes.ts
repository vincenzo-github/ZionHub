import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { comparePassword, generateToken, verifyToken, authMiddleware } from "./auth";
import type { AuthUser } from "@shared/schema";
import {
  insertMinistrySchema,
  insertEventSchema,
  insertVolunteerSchema,
  insertInventorySchema,
  insertTemplateSchema,
  insertSetlistSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // ============================================
  // AUTH ROUTES
  // ============================================

  // Login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email e senha são obrigatórios" });
      }

      // Find user
      const user = await storage.getUserByEmail(email);
      if (!user || user.status !== 'ACTIVE') {
        return res.status(401).json({ error: "Credenciais inválidas" });
      }

      // Verify password
      const isPasswordValid = await comparePassword(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ error: "Credenciais inválidas" });
      }

      // Get user roles
      const userRoles = await storage.getUserRoles(user.id);
      const roles = userRoles.map(ur => ur.role);

      // Generate token
      const token = generateToken({
        userId: user.id,
        email: user.email,
        churchId: user.church_id,
      });

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;

      const authUser: AuthUser = {
        ...userWithoutPassword,
        roles,
        active_role: user.primary_role,
      };

      return res.json({ user: authUser, token });
    } catch (error: any) {
      console.error('Login error:', error);
      return res.status(500).json({ error: error.message || "Erro ao fazer login" });
    }
  });

  // Verify token and get current user
  app.get("/api/auth/me", authMiddleware, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const user = await storage.getUser(userId);

      if (!user || user.status !== 'ACTIVE') {
        return res.status(404).json({ error: "Usuário não encontrado" });
      }

      // Get user roles
      const userRoles = await storage.getUserRoles(user.id);
      const roles = userRoles.map(ur => ur.role);

      // Remove password
      const { password: _, ...userWithoutPassword } = user;

      const authUser: AuthUser = {
        ...userWithoutPassword,
        roles,
        active_role: user.primary_role,
      };

      return res.json({ user: authUser });
    } catch (error: any) {
      console.error('Get user error:', error);
      return res.status(500).json({ error: error.message || "Erro ao buscar usuário" });
    }
  });

  // ============================================
  // MINISTRIES ROUTES
  // ============================================

  app.get("/api/ministries", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const ministries = await storage.getMinistries(churchId);
      return res.json(ministries);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/ministries", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const data = insertMinistrySchema.parse({ ...req.body, church_id: churchId });
      const ministry = await storage.createMinistry(data);
      return res.status(201).json(ministry);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/ministries/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const ministry = await storage.updateMinistry(id, req.body);
      if (!ministry) {
        return res.status(404).json({ error: "Ministério não encontrado" });
      }
      return res.json(ministry);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/ministries/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteMinistry(id);
      if (!deleted) {
        return res.status(404).json({ error: "Ministério não encontrado" });
      }
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // EVENTS ROUTES
  // ============================================

  app.get("/api/events", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const events = await storage.getEvents(churchId);
      return res.json(events);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/events", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const data = insertEventSchema.parse({ ...req.body, church_id: churchId });
      const event = await storage.createEvent(data);
      return res.status(201).json(event);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/events/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const event = await storage.updateEvent(id, req.body);
      if (!event) {
        return res.status(404).json({ error: "Evento não encontrado" });
      }
      return res.json(event);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/events/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteEvent(id);
      if (!deleted) {
        return res.status(404).json({ error: "Evento não encontrado" });
      }
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // VOLUNTEERS ROUTES
  // ============================================

  app.get("/api/volunteers", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const volunteers = await storage.getVolunteers(churchId);
      
      // Enrich with user data
      const enrichedVolunteers = await Promise.all(
        volunteers.map(async (v) => {
          const user = await storage.getUser(v.user_id);
          const ministry = v.ministry_id ? await storage.getMinistry(v.ministry_id) : null;
          return {
            ...v,
            user: user ? { id: user.id, name: user.name, email: user.email, phone: user.phone } : null,
            ministry: ministry ? { id: ministry.id, name: ministry.name, color: ministry.color } : null,
          };
        })
      );
      
      return res.json(enrichedVolunteers);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/volunteers", authMiddleware, async (req, res) => {
    try {
      const data = insertVolunteerSchema.parse(req.body);
      const volunteer = await storage.createVolunteer(data);
      return res.status(201).json(volunteer);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/volunteers/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const volunteer = await storage.updateVolunteer(id, req.body);
      if (!volunteer) {
        return res.status(404).json({ error: "Voluntário não encontrado" });
      }
      return res.json(volunteer);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/volunteers/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteVolunteer(id);
      if (!deleted) {
        return res.status(404).json({ error: "Voluntário não encontrado" });
      }
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // INVENTORY ROUTES
  // ============================================

  app.get("/api/inventory", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const items = await storage.getInventoryItems(churchId);
      return res.json(items);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/inventory", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const data = insertInventorySchema.parse({ ...req.body, church_id: churchId });
      const item = await storage.createInventoryItem(data);
      return res.status(201).json(item);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/inventory/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const item = await storage.updateInventoryItem(id, req.body);
      if (!item) {
        return res.status(404).json({ error: "Item não encontrado" });
      }
      return res.json(item);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/inventory/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteInventoryItem(id);
      if (!deleted) {
        return res.status(404).json({ error: "Item não encontrado" });
      }
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // GAMIFICATION ROUTES
  // ============================================

  app.get("/api/gamification/leaderboard", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const points = await storage.getGamificationPoints(churchId);
      
      // Enrich with user data
      const enrichedPoints = await Promise.all(
        points.map(async (p) => {
          const user = await storage.getUser(p.user_id);
          const achievements = await storage.getUserAchievements(p.user_id);
          return {
            ...p,
            user: user ? { id: user.id, name: user.name } : null,
            achievements: achievements.length,
          };
        })
      );
      
      return res.json(enrichedPoints);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/gamification/achievements/:userId", authMiddleware, async (req, res) => {
    try {
      const { userId } = req.params;
      const achievements = await storage.getUserAchievements(userId);
      return res.json(achievements);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // TEMPLATES ROUTES
  // ============================================

  app.get("/api/templates", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const templates = await storage.getTemplates(churchId);
      return res.json(templates);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/templates", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const data = insertTemplateSchema.parse({ ...req.body, church_id: churchId });
      const template = await storage.createTemplate(data);
      return res.status(201).json(template);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/templates/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const template = await storage.updateTemplate(id, req.body);
      if (!template) {
        return res.status(404).json({ error: "Template não encontrado" });
      }
      return res.json(template);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/templates/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteTemplate(id);
      if (!deleted) {
        return res.status(404).json({ error: "Template não encontrado" });
      }
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // SETLISTS ROUTES
  // ============================================

  app.get("/api/setlists", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const setlists = await storage.getSetlists(churchId);
      return res.json(setlists);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/setlists", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      const userId = (req as any).userId;
      const data = insertSetlistSchema.parse({
        ...req.body,
        church_id: churchId,
        created_by: userId,
      });
      const setlist = await storage.createSetlist(data);
      return res.status(201).json(setlist);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/setlists/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const setlist = await storage.updateSetlist(id, req.body);
      if (!setlist) {
        return res.status(404).json({ error: "Setlist não encontrado" });
      }
      return res.json(setlist);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/setlists/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteSetlist(id);
      if (!deleted) {
        return res.status(404).json({ error: "Setlist não encontrado" });
      }
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // STATS ROUTE (for dashboard)
  // ============================================

  app.get("/api/stats", authMiddleware, async (req, res) => {
    try {
      const churchId = (req as any).churchId;
      
      const ministries = await storage.getMinistries(churchId);
      const events = await storage.getEvents(churchId);
      const volunteers = await storage.getVolunteers(churchId);
      
      // Count leaders (users with LEADER role)
      const allUserRoles = await Promise.all(
        Array.from((storage as any).users.values()).map((u: any) =>
          storage.getUserRoles(u.id)
        )
      );
      const leaders = allUserRoles.filter(roles =>
        roles.some(r => r.role === 'LEADER')
      ).length;

      const stats = {
        ministries: ministries.length,
        events: events.length,
        leaders,
        volunteers: volunteers.length,
        users: Array.from((storage as any).users.values()).length,
      };

      return res.json(stats);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
