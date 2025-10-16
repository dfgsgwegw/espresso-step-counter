import { type StepRecord, type InsertStepRecord } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getStepRecord(date: string): Promise<StepRecord | undefined>;
  getAllStepRecords(): Promise<StepRecord[]>;
  upsertStepRecord(record: InsertStepRecord): Promise<StepRecord>;
  updateSteps(date: string, steps: number): Promise<StepRecord>;
  updateGoal(date: string, goal: number): Promise<StepRecord>;
}

export class MemStorage implements IStorage {
  private stepRecords: Map<string, StepRecord>;

  constructor() {
    this.stepRecords = new Map();
  }

  async getStepRecord(date: string): Promise<StepRecord | undefined> {
    return this.stepRecords.get(date);
  }

  async getAllStepRecords(): Promise<StepRecord[]> {
    return Array.from(this.stepRecords.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async upsertStepRecord(insertRecord: InsertStepRecord): Promise<StepRecord> {
    const existing = this.stepRecords.get(insertRecord.date);
    
    if (existing) {
      const updated: StepRecord = {
        ...existing,
        steps: insertRecord.steps,
        goal: insertRecord.goal,
      };
      this.stepRecords.set(insertRecord.date, updated);
      return updated;
    }

    const id = randomUUID();
    const record: StepRecord = {
      id,
      ...insertRecord,
    };
    this.stepRecords.set(insertRecord.date, record);
    return record;
  }

  async updateSteps(date: string, steps: number): Promise<StepRecord> {
    const existing = this.stepRecords.get(date);
    
    if (existing) {
      const updated: StepRecord = {
        ...existing,
        steps,
      };
      this.stepRecords.set(date, updated);
      return updated;
    }

    const id = randomUUID();
    const record: StepRecord = {
      id,
      date,
      steps,
      goal: 10000,
    };
    this.stepRecords.set(date, record);
    return record;
  }

  async updateGoal(date: string, goal: number): Promise<StepRecord> {
    const existing = this.stepRecords.get(date);
    
    if (existing) {
      const updated: StepRecord = {
        ...existing,
        goal,
      };
      this.stepRecords.set(date, updated);
      return updated;
    }

    const id = randomUUID();
    const record: StepRecord = {
      id,
      date,
      steps: 0,
      goal,
    };
    this.stepRecords.set(date, record);
    return record;
  }
}

export const storage = new MemStorage();
