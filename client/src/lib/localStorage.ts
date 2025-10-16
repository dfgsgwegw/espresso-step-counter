import { StepRecord } from "@shared/schema";

const STORAGE_KEY = 'espresso-step-records';

export const localStorageAPI = {
  // Get all step records
  getAllStepRecords: (): StepRecord[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  // Get step record for a specific date
  getStepRecord: (date: string): StepRecord | null => {
    const records = localStorageAPI.getAllStepRecords();
    return records.find(record => record.date === date) || null;
  },

  // Get or create today's record
  getTodayRecord: (): StepRecord => {
    const today = new Date().toISOString().split("T")[0];
    let record = localStorageAPI.getStepRecord(today);
    
    if (!record) {
      record = {
        id: crypto.randomUUID(),
        date: today,
        steps: 0,
        goal: 10000,
      };
      localStorageAPI.saveStepRecord(record);
    }
    
    return record;
  },

  // Save or update a step record
  saveStepRecord: (record: StepRecord): StepRecord => {
    const records = localStorageAPI.getAllStepRecords();
    const existingIndex = records.findIndex(r => r.date === record.date);
    
    if (existingIndex >= 0) {
      records[existingIndex] = record;
    } else {
      records.push(record);
    }
    
    // Sort by date descending (newest first)
    records.sort((a, b) => b.date.localeCompare(a.date));
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return record;
  },

  // Update steps for a specific date
  updateSteps: (date: string, steps: number): StepRecord => {
    let record = localStorageAPI.getStepRecord(date);
    
    if (!record) {
      record = {
        id: crypto.randomUUID(),
        date,
        steps,
        goal: 10000,
      };
    } else {
      record = { ...record, steps };
    }
    
    return localStorageAPI.saveStepRecord(record);
  },

  // Update goal for a specific date
  updateGoal: (date: string, goal: number): StepRecord => {
    let record = localStorageAPI.getStepRecord(date);
    
    if (!record) {
      record = {
        id: crypto.randomUUID(),
        date,
        steps: 0,
        goal,
      };
    } else {
      record = { ...record, goal };
    }
    
    return localStorageAPI.saveStepRecord(record);
  },
};
