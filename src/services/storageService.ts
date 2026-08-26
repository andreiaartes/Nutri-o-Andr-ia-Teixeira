import { UserProfile, MealPlan, WeightLogEntry, FoodItem } from '../types';
import { INITIAL_USER_PROFILE, INITIAL_MEAL_PLANS, INITIAL_WEIGHT_LOGS, DEFAULT_FOOD_DATABASE } from '../data/mockData';

const STORAGE_KEYS = {
  PROFILE: 'nutri_andreia_profile_v1',
  MEAL_PLANS: 'nutri_andreia_meal_plans_v1',
  ACTIVE_PLAN_ID: 'nutri_andreia_active_plan_id_v1',
  WEIGHT_LOGS: 'nutri_andreia_weight_logs_v1',
  FOODS: 'nutri_andreia_foods_v1',
  WATER_INTAKE: 'nutri_andreia_water_intake_v1'
};

export const StorageService = {
  getUserProfile(): UserProfile {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Error reading profile from localStorage', e);
    }
    return INITIAL_USER_PROFILE;
  },

  saveUserProfile(profile: UserProfile): void {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.warn('Error saving profile to localStorage', e);
    }
  },

  getMealPlans(): MealPlan[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MEAL_PLANS);
      if (data) {
        const parsed: MealPlan[] = JSON.parse(data);
        if (parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading meal plans from localStorage', e);
    }
    return INITIAL_MEAL_PLANS;
  },

  saveMealPlans(plans: MealPlan[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.MEAL_PLANS, JSON.stringify(plans));
    } catch (e) {
      console.warn('Error saving meal plans to localStorage', e);
    }
  },

  saveMealPlan(plan: MealPlan): void {
    const plans = this.getMealPlans();
    const index = plans.findIndex(p => p.id === plan.id);
    if (index >= 0) {
      plans[index] = { ...plan, updatedAt: new Date().toISOString() };
    } else {
      plans.push({ ...plan, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    this.saveMealPlans(plans);
  },

  deleteMealPlan(planId: string): void {
    const plans = this.getMealPlans().filter(p => p.id !== planId);
    this.saveMealPlans(plans);
  },

  getActiveMealPlanId(): string {
    try {
      const id = localStorage.getItem(STORAGE_KEYS.ACTIVE_PLAN_ID);
      if (id) return id;
    } catch (e) {
      console.warn('Error reading active plan id', e);
    }
    const plans = this.getMealPlans();
    return plans[0]?.id || 'mp-1';
  },

  setActiveMealPlanId(planId: string): void {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_PLAN_ID, planId);
    } catch (e) {
      console.warn('Error saving active plan id', e);
    }
  },

  getWeightLogs(): WeightLogEntry[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.WEIGHT_LOGS);
      if (data) {
        const parsed = JSON.parse(data);
        if (parsed.length > 0) {
          return parsed.sort((a: WeightLogEntry, b: WeightLogEntry) => new Date(a.date).getTime() - new Date(b.date).getTime());
        }
      }
    } catch (e) {
      console.warn('Error reading weight logs from localStorage', e);
    }
    return INITIAL_WEIGHT_LOGS;
  },

  saveWeightLogs(logs: WeightLogEntry[]): void {
    try {
      const sorted = [...logs].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      localStorage.setItem(STORAGE_KEYS.WEIGHT_LOGS, JSON.stringify(sorted));
    } catch (e) {
      console.warn('Error saving weight logs to localStorage', e);
    }
  },

  addWeightLog(entry: WeightLogEntry): WeightLogEntry[] {
    const logs = this.getWeightLogs();
    const existingIndex = logs.findIndex(l => l.id === entry.id || l.date === entry.date);
    if (existingIndex >= 0) {
      logs[existingIndex] = entry;
    } else {
      logs.push(entry);
    }
    this.saveWeightLogs(logs);
    return this.getWeightLogs();
  },

  deleteWeightLog(id: string): WeightLogEntry[] {
    const logs = this.getWeightLogs().filter(l => l.id !== id);
    this.saveWeightLogs(logs);
    return logs;
  },

  getFoodDatabase(): FoodItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FOODS);
      if (data) {
        const parsed = JSON.parse(data);
        if (parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading foods from localStorage', e);
    }
    return DEFAULT_FOOD_DATABASE;
  },

  saveFoodDatabase(foods: FoodItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.FOODS, JSON.stringify(foods));
    } catch (e) {
      console.warn('Error saving foods to localStorage', e);
    }
  },

  addFoodItem(food: FoodItem): FoodItem[] {
    const foods = this.getFoodDatabase();
    const existingIndex = foods.findIndex(f => f.id === food.id);
    if (existingIndex >= 0) {
      foods[existingIndex] = food;
    } else {
      foods.unshift(food);
    }
    this.saveFoodDatabase(foods);
    return foods;
  },

  getDailyWater(): number {
    return this.getTodayWaterIntake();
  },

  saveDailyWater(amountMl: number): void {
    this.saveTodayWaterIntake(amountMl);
  },

  getTodayWaterIntake(): number {
    try {
      const today = new Date().toISOString().split('T')[0];
      const data = localStorage.getItem(`${STORAGE_KEYS.WATER_INTAKE}_${today}`);
      if (data) return parseInt(data, 10);
    } catch (e) {
      console.warn('Error reading water intake', e);
    }
    return 1850;
  },

  saveTodayWaterIntake(amountMl: number): void {
    try {
      const today = new Date().toISOString().split('T')[0];
      localStorage.setItem(`${STORAGE_KEYS.WATER_INTAKE}_${today}`, amountMl.toString());
    } catch (e) {
      console.warn('Error saving water intake', e);
    }
  },

  exportFullBackup(): string {
    const backup = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      profile: this.getUserProfile(),
      mealPlans: this.getMealPlans(),
      weightLogs: this.getWeightLogs(),
      customFoods: this.getFoodDatabase().filter(f => f.isCustom)
    };
    return JSON.stringify(backup, null, 2);
  },

  importBackup(jsonString: string): boolean {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.profile) this.saveUserProfile(parsed.profile);
      if (parsed.mealPlans) this.saveMealPlans(parsed.mealPlans);
      if (parsed.weightLogs) this.saveWeightLogs(parsed.weightLogs);
      return true;
    } catch (e) {
      console.error('Import failed', e);
      return false;
    }
  },

  resetToDefaults(): void {
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    localStorage.removeItem(STORAGE_KEYS.MEAL_PLANS);
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_PLAN_ID);
    localStorage.removeItem(STORAGE_KEYS.WEIGHT_LOGS);
    localStorage.removeItem(STORAGE_KEYS.FOODS);
  },

  resetToDefault(): void {
    this.resetToDefaults();
  }
};
