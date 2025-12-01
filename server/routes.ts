import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertAnnouncementSchema,
  insertEventSchema,
  insertAssignmentSchema,
  insertDocumentSchema,
} from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Admin password verification
  app.post("/api/admin/verify", (req, res) => {
    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminPassword) {
      console.error("ADMIN_PASSWORD environment variable is not set");
      return res.status(500).json({ error: "Server configuration error" });
    }

    if (password === adminPassword) {
      return res.status(200).json({ success: true });
    } else {
      return res.status(401).json({ error: "Invalid password" });
    }
  });

  // Chat endpoint - searches database for relevant information
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const response = await generateChatResponse(message.toLowerCase());
      return res.json({ response });
    } catch (error) {
      console.error("Chat error:", error);
      return res.status(500).json({ error: "Failed to process message" });
    }
  });

  // Announcements CRUD
  app.get("/api/announcements", async (req, res) => {
    try {
      const items = await storage.getAnnouncements();
      return res.json(items);
    } catch (error) {
      console.error("Error fetching announcements:", error);
      return res.status(500).json({ error: "Failed to fetch announcements" });
    }
  });

  app.post("/api/announcements", async (req, res) => {
    try {
      const parsed = insertAnnouncementSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const item = await storage.createAnnouncement(parsed.data);
      return res.status(201).json(item);
    } catch (error) {
      console.error("Error creating announcement:", error);
      return res.status(500).json({ error: "Failed to create announcement" });
    }
  });

  app.put("/api/announcements/:id", async (req, res) => {
    try {
      const item = await storage.updateAnnouncement(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ error: "Announcement not found" });
      }
      return res.json(item);
    } catch (error) {
      console.error("Error updating announcement:", error);
      return res.status(500).json({ error: "Failed to update announcement" });
    }
  });

  app.delete("/api/announcements/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteAnnouncement(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Announcement not found" });
      }
      return res.status(204).send();
    } catch (error) {
      console.error("Error deleting announcement:", error);
      return res.status(500).json({ error: "Failed to delete announcement" });
    }
  });

  // Events CRUD
  app.get("/api/events", async (req, res) => {
    try {
      const items = await storage.getEvents();
      return res.json(items);
    } catch (error) {
      console.error("Error fetching events:", error);
      return res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  app.post("/api/events", async (req, res) => {
    try {
      const parsed = insertEventSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const item = await storage.createEvent(parsed.data);
      return res.status(201).json(item);
    } catch (error) {
      console.error("Error creating event:", error);
      return res.status(500).json({ error: "Failed to create event" });
    }
  });

  app.put("/api/events/:id", async (req, res) => {
    try {
      const item = await storage.updateEvent(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ error: "Event not found" });
      }
      return res.json(item);
    } catch (error) {
      console.error("Error updating event:", error);
      return res.status(500).json({ error: "Failed to update event" });
    }
  });

  app.delete("/api/events/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteEvent(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Event not found" });
      }
      return res.status(204).send();
    } catch (error) {
      console.error("Error deleting event:", error);
      return res.status(500).json({ error: "Failed to delete event" });
    }
  });

  // Assignments CRUD
  app.get("/api/assignments", async (req, res) => {
    try {
      const items = await storage.getAssignments();
      return res.json(items);
    } catch (error) {
      console.error("Error fetching assignments:", error);
      return res.status(500).json({ error: "Failed to fetch assignments" });
    }
  });

  app.post("/api/assignments", async (req, res) => {
    try {
      const parsed = insertAssignmentSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const item = await storage.createAssignment(parsed.data);
      return res.status(201).json(item);
    } catch (error) {
      console.error("Error creating assignment:", error);
      return res.status(500).json({ error: "Failed to create assignment" });
    }
  });

  app.put("/api/assignments/:id", async (req, res) => {
    try {
      const item = await storage.updateAssignment(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ error: "Assignment not found" });
      }
      return res.json(item);
    } catch (error) {
      console.error("Error updating assignment:", error);
      return res.status(500).json({ error: "Failed to update assignment" });
    }
  });

  app.delete("/api/assignments/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteAssignment(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Assignment not found" });
      }
      return res.status(204).send();
    } catch (error) {
      console.error("Error deleting assignment:", error);
      return res.status(500).json({ error: "Failed to delete assignment" });
    }
  });

  // Documents CRUD
  app.get("/api/documents", async (req, res) => {
    try {
      const items = await storage.getDocuments();
      return res.json(items);
    } catch (error) {
      console.error("Error fetching documents:", error);
      return res.status(500).json({ error: "Failed to fetch documents" });
    }
  });

  app.post("/api/documents", async (req, res) => {
    try {
      const parsed = insertDocumentSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const item = await storage.createDocument(parsed.data);
      return res.status(201).json(item);
    } catch (error) {
      console.error("Error creating document:", error);
      return res.status(500).json({ error: "Failed to create document" });
    }
  });

  app.put("/api/documents/:id", async (req, res) => {
    try {
      const item = await storage.updateDocument(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ error: "Document not found" });
      }
      return res.json(item);
    } catch (error) {
      console.error("Error updating document:", error);
      return res.status(500).json({ error: "Failed to update document" });
    }
  });

  app.delete("/api/documents/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteDocument(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Document not found" });
      }
      return res.status(204).send();
    } catch (error) {
      console.error("Error deleting document:", error);
      return res.status(500).json({ error: "Failed to delete document" });
    }
  });

  // Dashboard stats
  app.get("/api/stats", async (req, res) => {
    try {
      const [announcementsList, eventsList, assignmentsList, documentsList] = await Promise.all([
        storage.getAnnouncements(),
        storage.getUpcomingEvents(),
        storage.getUpcomingAssignments(),
        storage.getDocuments(),
      ]);

      return res.json({
        announcements: announcementsList.length,
        events: eventsList.length,
        assignments: assignmentsList.length,
        documents: documentsList.length,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      return res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  return httpServer;
}

// Chat response generator based on database content
async function generateChatResponse(query: string): Promise<string> {
  const keywords = {
    announcement: ["announcement", "announcements", "news", "update", "updates", "notice", "notices"],
    event: ["event", "events", "happening", "schedule", "calendar", "upcoming"],
    assignment: ["assignment", "assignments", "homework", "due", "deadline", "work", "task"],
    document: ["document", "documents", "policy", "policies", "handbook", "rule", "rules", "procedure"],
    help: ["help", "hi", "hello", "hey", "what can you", "how do i"],
  };

  // Check for help/greeting
  if (keywords.help.some(k => query.includes(k))) {
    return "Hello! I can help you find information about:\n\n• **Announcements** - Latest school news and updates\n• **Events** - Upcoming school events and activities\n• **Assignments** - Homework and due dates\n• **Documents** - School policies and handbooks\n\nJust ask me something like \"What are the latest announcements?\" or \"When is the next event?\"";
  }

  // Check for announcements
  if (keywords.announcement.some(k => query.includes(k))) {
    const items = await storage.getAnnouncements();
    if (items.length === 0) {
      return "There are no announcements at the moment. Check back later for updates!";
    }
    const latest = items.slice(0, 5);
    let response = "Here are the latest announcements:\n\n";
    latest.forEach((item, i) => {
      const date = new Date(item.createdAt).toLocaleDateString();
      response += `**${i + 1}. ${item.title}**\n${item.content}\n_(${date})_\n\n`;
    });
    return response;
  }

  // Check for events
  if (keywords.event.some(k => query.includes(k))) {
    const items = await storage.getUpcomingEvents();
    if (items.length === 0) {
      return "There are no upcoming events scheduled at the moment.";
    }
    let response = "Here are the upcoming events:\n\n";
    items.slice(0, 5).forEach((item, i) => {
      const date = new Date(item.date).toLocaleDateString();
      response += `**${i + 1}. ${item.title}**\n${item.description}\n📅 ${date} at ${item.time}\n📍 ${item.location}\n\n`;
    });
    return response;
  }

  // Check for assignments
  if (keywords.assignment.some(k => query.includes(k))) {
    const items = await storage.getUpcomingAssignments();
    if (items.length === 0) {
      return "There are no upcoming assignments at the moment.";
    }
    let response = "Here are the upcoming assignments:\n\n";
    items.slice(0, 5).forEach((item, i) => {
      const date = new Date(item.dueDate).toLocaleDateString();
      response += `**${i + 1}. ${item.title}** (${item.subject})\n${item.description}\n📅 Due: ${date} | Grade ${item.grade}\n\n`;
    });
    return response;
  }

  // Check for documents/policies
  if (keywords.document.some(k => query.includes(k))) {
    const items = await storage.getDocuments();
    if (items.length === 0) {
      return "There are no documents available at the moment.";
    }
    
    // Search for specific content
    const searchResults = await storage.searchDocuments(query);
    if (searchResults.length > 0) {
      const doc = searchResults[0];
      return `**${doc.title}**\n\n${doc.content}`;
    }

    let response = "Here are the available school documents:\n\n";
    items.slice(0, 5).forEach((item, i) => {
      response += `**${i + 1}. ${item.title}**\n${item.content.substring(0, 150)}...\n\n`;
    });
    return response;
  }

  // General search across all content
  const [announcementResults, eventResults, assignmentResults, documentResults] = await Promise.all([
    storage.searchAnnouncements(query),
    storage.searchEvents(query),
    storage.searchAssignments(query),
    storage.searchDocuments(query),
  ]);

  const totalResults = announcementResults.length + eventResults.length + assignmentResults.length + documentResults.length;

  if (totalResults === 0) {
    return "I couldn't find any information matching your question. Try asking about:\n\n• Announcements\n• Events\n• Assignments\n• School policies and documents\n\nOr try rephrasing your question!";
  }

  let response = "Here's what I found:\n\n";

  if (announcementResults.length > 0) {
    response += "**Announcements:**\n";
    announcementResults.slice(0, 2).forEach(item => {
      response += `• ${item.title}: ${item.content.substring(0, 100)}...\n`;
    });
    response += "\n";
  }

  if (eventResults.length > 0) {
    response += "**Events:**\n";
    eventResults.slice(0, 2).forEach(item => {
      const date = new Date(item.date).toLocaleDateString();
      response += `• ${item.title} - ${date} at ${item.location}\n`;
    });
    response += "\n";
  }

  if (assignmentResults.length > 0) {
    response += "**Assignments:**\n";
    assignmentResults.slice(0, 2).forEach(item => {
      const date = new Date(item.dueDate).toLocaleDateString();
      response += `• ${item.title} (${item.subject}) - Due: ${date}\n`;
    });
    response += "\n";
  }

  if (documentResults.length > 0) {
    response += "**Documents:**\n";
    documentResults.slice(0, 2).forEach(item => {
      response += `• ${item.title}: ${item.content.substring(0, 100)}...\n`;
    });
  }

  return response;
}
