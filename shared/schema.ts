import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const stepRecords = pgTable("step_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date").notNull().unique(),
  steps: integer("steps").notNull().default(0),
  goal: integer("goal").notNull().default(10000),
});

export const insertStepRecordSchema = createInsertSchema(stepRecords).omit({
  id: true,
});

export type InsertStepRecord = z.infer<typeof insertStepRecordSchema>;
export type StepRecord = typeof stepRecords.$inferSelect;
