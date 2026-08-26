export type SportType = 
  | 'Musculação / Hipertrofia'
  | 'CrossFit & Funcional'
  | 'Corrida / Atletismo'
  | 'Ciclismo'
  | 'Natação'
  | 'Artes Marciais / Lutas'
  | 'Futebol & Coletivos'
  | 'Triatlo & Endurance'
  | 'Outro';

export type NutritionGoal = 
  | 'Emagrecimento & Definição'
  | 'Hipertrofia & Ganho de Massa'
  | 'Performance & Resistência'
  | 'Manutenção & Saúde'
  | 'Recomposição Corporal';

export type ActivityLevel = 
  | 'Sedentário (pouco ou nenhum exercício)'
  | 'Leve (1 a 3 dias/semana)'
  | 'Moderado (3 a 5 dias/semana)'
  | 'Intenso (6 a 7 dias/semana)'
  | 'Muito Intenso (atletas com 2 treinos/dia)';

export type DietPreference = 
  | 'Onívoro'
  | 'Vegetariano'
  | 'Vegano'
  | 'Sem Glúten'
  | 'Sem Lactose'
  | 'Low Carb'
  | 'Hiperproteica';

export interface UserProfile {
  name: string;
  age: number;
  sex: 'masculino' | 'feminino';
  heightCm: number;
  currentWeightKg: number;
  targetWeightKg: number;
  initialWeightKg: number;
  activityLevel: ActivityLevel;
  primarySport: SportType;
  goal: NutritionGoal;
  dietPreference: DietPreference;
  dailyWaterTargetMl: number;
  targetCalories: number;
  targetProteinGrams: number;
  targetCarbsGrams: number;
  targetFatsGrams: number;
  notes?: string;
}

export interface FoodItem {
  id: string;
  name: string;
  category: 'Proteínas' | 'Carboidratos' | 'Gorduras Boas' | 'Frutas' | 'Vegetais & Saladas' | 'Laticínios & Ovos' | 'Suplementos' | 'Bebidas';
  servingGrams: number;
  servingUnit: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber?: number;
  isCustom?: boolean;
}

export interface MealItem {
  id: string;
  foodId: string;
  foodName: string;
  portionGrams: number;
  portionUnit: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  notes?: string;
}

export interface Meal {
  id: string;
  name: string;
  suggestedTime: string;
  type: 'cafe_manha' | 'lanche_manha' | 'almoco' | 'pre_treino' | 'pos_treino' | 'jantar' | 'ceia' | 'outro';
  items: MealItem[];
  notes?: string;
}

export interface MealPlan {
  id: string;
  title: string;
  description: string;
  goal: NutritionGoal;
  sport: SportType;
  targetCalories: number;
  targetProteinGrams: number;
  targetCarbsGrams: number;
  targetFatsGrams: number;
  meals: Meal[];
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  isTemplate?: boolean;
  notes?: string;
}

export interface WeightLogEntry {
  id: string;
  date: string;
  weightKg: number;
  bodyFatPercent?: number;
  waistCm?: number;
  notes?: string;
  mood?: '🔥 Excelente' | '💪 Focado' | '⚡ Energizado' | '😴 Cansado' | '⚖️ Estável';
}

export interface Recipe {
  id: string;
  title: string;
  category: 'Pré-Treino' | 'Pós-Treino' | 'Almoço & Jantar' | 'Lanches Proteicos' | 'Doces & Sobremesas Fit';
  prepTimeMinutes: number;
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  ingredients: string[];
  instructions: string[];
  nutriTip: string;
  sportFocus: string;
}

export interface ArticleTip {
  id: string;
  title: string;
  category: 'Emagrecimento' | 'Performance' | 'Suplementação' | 'Hidratação' | 'Timing de Nutrientes' | 'Receitas & Hábitos';
  readingTimeMinutes: number;
  summary: string;
  content: string;
  keyTakeaways: string[];
  author: string;
  publishDate: string;
}

export interface NutritionistContactInfo {
  name: string;
  title: string;
  crn: string;
  email: string;
  whatsapp: string;
  instagram: string;
  specialties: string[];
  bio: string;
  location: string;
}
