import { UserProfile, NutritionGoal, ActivityLevel, Meal, MealPlan } from '../types';

export const ACTIVITY_MULTIPLIERS: Record<string, number> = {
  'Sedentário (pouco ou nenhum exercício)': 1.2,
  'Leve (1 a 3 dias/semana)': 1.375,
  'Moderado (3 a 5 dias/semana)': 1.55,
  'Intenso (6 a 7 dias/semana)': 1.725,
  'Muito Intenso (atletas com 2 treinos/dia)': 1.9
};

/**
 * Calculates Basal Metabolic Rate (BMR / TMB) using the Mifflin-St Jeor Equation
 */
export function calculateBMR(weightKg: number, heightCm: number, age: number, sex: 'masculino' | 'feminino'): number {
  if (sex === 'masculino') {
    return Math.round(10 * weightKg + 6.25 * heightCm - 5 * age + 5);
  } else {
    return Math.round(10 * weightKg + 6.25 * heightCm - 5 * age - 161);
  }
}

/**
 * Calculates Total Daily Energy Expenditure (TDEE / GET)
 */
export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] || 1.55;
  return Math.round(bmr * multiplier);
}

/**
 * Calculates suggested target calories based on goal
 */
export function calculateTargetCalories(tdee: number, goal: NutritionGoal): number {
  switch (goal) {
    case 'Emagrecimento & Definição':
      return Math.round(tdee - 450); // Déficit moderado sustentável
    case 'Hipertrofia & Ganho de Massa':
      return Math.round(tdee + 350); // Superávit limpo
    case 'Performance & Resistência':
      return Math.round(tdee + 100); // Ligeiramente acima da manutenção
    case 'Recomposição Corporal':
      return Math.round(tdee - 200); // Déficit leve com treino pesado
    case 'Manutenção & Saúde':
    default:
      return Math.round(tdee);
  }
}

/**
 * Calculates suggested macronutrient distribution in grams based on bodyweight and goal
 */
export function calculateSuggestedMacros(weightKg: number, targetCalories: number, goal: NutritionGoal): {
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
} {
  let proteinPerKg = 2.0;
  let fatPerKg = 0.8;

  switch (goal) {
    case 'Emagrecimento & Definição':
      proteinPerKg = 2.2; // Alta proteína para proteção de massa magra
      fatPerKg = 0.75;
      break;
    case 'Hipertrofia & Ganho de Massa':
      proteinPerKg = 2.0;
      fatPerKg = 0.9;
      break;
    case 'Performance & Resistência':
      proteinPerKg = 1.8;
      fatPerKg = 0.8;
      break;
    case 'Recomposição Corporal':
      proteinPerKg = 2.3;
      fatPerKg = 0.8;
      break;
    default:
      proteinPerKg = 1.8;
      fatPerKg = 0.8;
      break;
  }

  const proteinGrams = Math.round(weightKg * proteinPerKg);
  const fatsGrams = Math.round(weightKg * fatPerKg);

  const proteinKcal = proteinGrams * 4;
  const fatsKcal = fatsGrams * 9;
  const remainingKcal = Math.max(0, targetCalories - (proteinKcal + fatsKcal));
  const carbsGrams = Math.round(remainingKcal / 4);

  return {
    proteinGrams,
    carbsGrams,
    fatsGrams
  };
}

/**
 * Calculates daily recommended water intake (ml)
 */
export function calculateDailyWater(weightKg: number, activityLevel: ActivityLevel): number {
  const baseMlPerKg = 40;
  let workoutExtraMl = 0;
  if (activityLevel.includes('Intenso') || activityLevel.includes('Muito Intenso')) {
    workoutExtraMl = 600;
  } else if (activityLevel.includes('Moderado')) {
    workoutExtraMl = 400;
  }
  return Math.round(weightKg * baseMlPerKg + workoutExtraMl);
}

/**
 * Calculates Body Mass Index (BMI / IMC) and category
 */
export function calculateBMI(weightKg: number, heightCm: number): {
  bmi: number;
  category: string;
  colorClass: string;
} {
  const heightMeters = heightCm / 100;
  const bmi = Number((weightKg / (heightMeters * heightMeters)).toFixed(1));

  if (bmi < 18.5) {
    return { bmi, category: 'Abaixo do Peso', colorClass: 'text-amber-600 bg-amber-50 border-amber-200' };
  } else if (bmi < 24.9) {
    return { bmi, category: 'Peso Saudável', colorClass: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
  } else if (bmi < 29.9) {
    return { bmi, category: 'Sobrepeso', colorClass: 'text-blue-700 bg-blue-50 border-blue-200' };
  } else if (bmi < 34.9) {
    return { bmi, category: 'Obesidade Grau I', colorClass: 'text-orange-700 bg-orange-50 border-orange-200' };
  } else {
    return { bmi, category: 'Obesidade Grau II+', colorClass: 'text-rose-700 bg-rose-50 border-rose-200' };
  }
}

/**
 * Computes totals of calories and macros for a list of meals
 */
export function computeMealTotals(meals: Meal[]): {
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
} {
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFats = 0;

  for (const meal of meals) {
    for (const item of meal.items) {
      totalCalories += item.calories || 0;
      totalProtein += item.protein || 0;
      totalCarbs += item.carbs || 0;
      totalFats += item.fats || 0;
    }
  }

  return {
    totalCalories: Math.round(totalCalories),
    totalProtein: Number(totalProtein.toFixed(1)),
    totalCarbs: Number(totalCarbs.toFixed(1)),
    totalFats: Number(totalFats.toFixed(1))
  };
}

/**
 * Computes totals for a single meal
 */
export function computeSingleMealTotal(meal: Meal): {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
} {
  let calories = 0;
  let protein = 0;
  let carbs = 0;
  let fats = 0;

  for (const item of meal.items) {
    calories += item.calories || 0;
    protein += item.protein || 0;
    carbs += item.carbs || 0;
    fats += item.fats || 0;
  }

  return {
    calories: Math.round(calories),
    protein: Number(protein.toFixed(1)),
    carbs: Number(carbs.toFixed(1)),
    fats: Number(fats.toFixed(1))
  };
}

/**
 * Formats date into readable Brazilian Portuguese format
 */
export function formatBRDate(dateString: string): string {
  try {
    const parts = dateString.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    const d = new Date(dateString);
    return d.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
  } catch {
    return dateString;
  }
}
