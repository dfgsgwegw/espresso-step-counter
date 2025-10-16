import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertStepRecordSchema } from "@shared/schema";
import { z } from "zod";

const updateStepsOnlySchema = z.object({
  date: z.string(),
  steps: z.number().min(0),
});

const updateGoalSchema = z.object({
  date: z.string(),
  goal: z.number().min(0),
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/steps/today", async (req, res) => {
    try {
      const today = new Date().toISOString().split("T")[0];
      let record = await storage.getStepRecord(today);
      
      if (!record) {
        record = await storage.upsertStepRecord({
          date: today,
          steps: 0,
          goal: 10000,
        });
      }
      
      res.json(record);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch today's steps" });
    }
  });

  app.get("/api/steps", async (req, res) => {
    try {
      const records = await storage.getAllStepRecords();
      res.json(records);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch step records" });
    }
  });

  app.post("/api/steps/update-steps", async (req, res) => {
    try {
      const data = updateStepsOnlySchema.parse(req.body);
      const record = await storage.updateSteps(data.date, data.steps);
      res.json(record);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid request data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to update steps" });
      }
    }
  });

  app.post("/api/steps/goal", async (req, res) => {
    try {
      const data = updateGoalSchema.parse(req.body);
      const record = await storage.updateGoal(data.date, data.goal);
      res.json(record);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid request data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to update goal" });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
