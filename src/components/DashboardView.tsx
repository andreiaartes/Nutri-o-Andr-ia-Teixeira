import React from 'react';
import { 
  Flame, 
  Target, 
  TrendingDown, 
  Droplet, 
  Clock, 
  ChevronRight, 
  Printer, 
  Utensils, 
  PlusCircle, 
  Award,
  Sparkles,
  Heart,
  CheckCircle2,
  Calendar,
  Zap
} from 'lucide-react';
import { UserProfile, MealPlan, WeightLogEntry } from '../types';
import { computeMealTotals, formatBRDate, calculateBMI } from '../utils/nutritionCalculators';
import { NUTRITIONIST_INFO } from '../data/mockData';

interface DashboardViewProps {
  userProfile: UserProfile;
  activeMealPlan: MealPlan;
  weightLogs: WeightLogEntry[];
  todayWaterMl: number;
  onAddWater: (amountMl: number) => void;
  onResetWater: () => void;
  onNavigateTab: (tab: string) => void;
  onOpenWeightModal: () => void;
  onPrintMealPlan: () => void;
  onOpenContact: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  userProfile,
  activeMealPlan,
  weightLogs,
  todayWaterMl,
  onAddWater,
  onResetWater,
  onNavigateTab,
  onOpenWeightModal,
  onPrintMealPlan,
  onOpenContact
}) => {
  const mealTotals = computeMealTotals(activeMealPlan.meals);
  const targetCalories = userProfile.targetCalories || activeMealPlan.targetCalories || 2000;
  const targetProtein = userProfile.targetProteinGrams || activeMealPlan.targetProteinGrams || 160;
  const targetCarbs = userProfile.targetCarbsGrams || activeMealPlan.targetCarbsGrams || 200;
  const targetFats = userProfile.targetFatsGrams || activeMealPlan.targetFatsGrams || 60;

  const calPercent = Math.min(100, Math.round((mealTotals.totalCalories / targetCalories) * 100));
  const proteinPercent = Math.min(100, Math.round((mealTotals.totalProtein / targetProtein) * 100));
  const carbsPercent = Math.min(100, Math.round((mealTotals.totalCarbs / targetCarbs) * 100));
  const fatsPercent = Math.min(100, Math.round((mealTotals.totalFats / targetFats) * 100));

  const waterTarget = userProfile.dailyWaterTargetMl || 3000;
  const waterPercent = Math.min(100, Math.round((todayWaterMl / waterTarget) * 100));

  // Weight progression calculation
  const latestWeightLog = weightLogs.length > 0 ? weightLogs[weightLogs.length - 1] : null;
  const currentWeight = latestWeightLog ? latestWeightLog.weightKg : userProfile.currentWeightKg;
  const initialWeight = userProfile.initialWeightKg;
  const targetWeight = userProfile.targetWeightKg;
  
  const totalChangeKg = Number((currentWeight - initialWeight).toFixed(1));
  const remainingKg = Number((currentWeight - targetWeight).toFixed(1));
  
  const totalToLose = initialWeight - targetWeight;
  const alreadyLost = initialWeight - currentWeight;
  const weightProgressPercent = totalToLose > 0 
    ? Math.max(0, Math.min(100, Math.round((alreadyLost / totalToLose) * 100)))
    : 100;

  const bmiInfo = calculateBMI(currentWeight, userProfile.heightCm);

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome & Athlete Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950 to-teal-900 text-white p-6 sm:p-8 shadow-lg">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5" />
              <span>Plano Nutricional Ativo • {activeMealPlan.sport}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-heading">
              Olá, {userProfile.name}! 👋
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Meta atual: <strong className="text-white font-semibold">{userProfile.goal}</strong>. 
              Seu plano prescrito por <span className="text-emerald-300 font-semibold">{NUTRITIONIST_INFO.name}</span> está calibrado com foco em rendimento atlético e composição corporal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onPrintMealPlan}
              className="inline-flex items-center px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/15 backdrop-blur-sm transition-all"
            >
              <Printer className="w-4 h-4 mr-2" />
              Imprimir Cardápio
            </button>
            <button
              onClick={() => onNavigateTab('meal-planner')}
              className="inline-flex items-center px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold shadow-md shadow-emerald-500/25 transition-all"
            >
              <Utensils className="w-4 h-4 mr-2" />
              Editar Cardápio
            </button>
          </div>
        </div>

        {/* Quick athlete metrics strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 mt-6 border-t border-white/10 text-xs">
          <div className="bg-white/5 rounded-lg p-2.5">
            <span className="text-slate-400 block text-[11px]">Modalidade</span>
            <strong className="text-white text-sm">{userProfile.primarySport}</strong>
          </div>
          <div className="bg-white/5 rounded-lg p-2.5">
            <span className="text-slate-400 block text-[11px]">Peso Atual</span>
            <strong className="text-white text-sm">{currentWeight} kg</strong>
            <span className="text-emerald-400 text-[10px] ml-1">({totalChangeKg <= 0 ? `${totalChangeKg}kg` : `+${totalChangeKg}kg`})</span>
          </div>
          <div className="bg-white/5 rounded-lg p-2.5">
            <span className="text-slate-400 block text-[11px]">Meta Calórica</span>
            <strong className="text-white text-sm">{targetCalories} kcal/dia</strong>
          </div>
          <div className="bg-white/5 rounded-lg p-2.5">
            <span className="text-slate-400 block text-[11px]">Classificação IMC</span>
            <strong className="text-white text-sm">{bmiInfo.bmi} • {bmiInfo.category}</strong>
          </div>
        </div>
      </section>

      {/* Main Stats: Calorie & Macro Target Gauges */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Caloric Energy Balance & Water Tracker */}
        <div className="space-y-6 lg:col-span-1">
          {/* Caloric Energy Target Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Energia Diária</h2>
                  <p className="text-xs text-slate-500">Planejado no Cardápio</p>
                </div>
              </div>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                calPercent >= 95 && calPercent <= 105 
                  ? 'bg-emerald-100 text-emerald-800' 
                  : calPercent < 95 
                  ? 'bg-amber-100 text-amber-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {calPercent}% da Meta
              </span>
            </div>

            <div className="text-center py-2">
              <div className="text-4xl font-extrabold text-slate-900 font-heading">
                {mealTotals.totalCalories}
                <span className="text-base font-semibold text-slate-500 ml-1.5">/ {targetCalories} kcal</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {mealTotals.totalCalories < targetCalories 
                  ? `Faltam ${targetCalories - mealTotals.totalCalories} kcal para completar seu plano prescrito`
                  : mealTotals.totalCalories > targetCalories
                  ? `Cardápio está ${mealTotals.totalCalories - targetCalories} kcal acima da meta calculada`
                  : `Meta calórica 100% atingida com perfeição!`}
              </p>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-emerald-600 to-teal-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, calPercent)}%` }}
              />
            </div>

            {/* Macro percentages */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
              <div className="p-2 rounded-lg bg-slate-50">
                <span className="text-[11px] text-slate-500 font-medium block">Proteína</span>
                <span className="text-sm font-bold text-slate-800">{mealTotals.totalProtein}g</span>
                <span className="text-[10px] text-emerald-600 font-semibold block">{proteinPercent}%</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-50">
                <span className="text-[11px] text-slate-500 font-medium block">Carbos</span>
                <span className="text-sm font-bold text-slate-800">{mealTotals.totalCarbs}g</span>
                <span className="text-[10px] text-blue-600 font-semibold block">{carbsPercent}%</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-50">
                <span className="text-[11px] text-slate-500 font-medium block">Gorduras</span>
                <span className="text-sm font-bold text-slate-800">{mealTotals.totalFats}g</span>
                <span className="text-[10px] text-amber-600 font-semibold block">{fatsPercent}%</span>
              </div>
            </div>
          </div>

          {/* Water Tracker Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-cyan-100 text-cyan-800">
                  <Droplet className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Hidratação do Dia</h2>
                  <p className="text-xs text-slate-500">Meta: {waterTarget} ml/dia</p>
                </div>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800">
                {waterPercent}%
              </span>
            </div>

            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-3xl font-extrabold text-slate-900 font-heading">{todayWaterMl}</span>
                <span className="text-xs font-medium text-slate-500 ml-1">ml consumidos</span>
              </div>
              <button
                onClick={onResetWater}
                className="text-[11px] text-slate-400 hover:text-slate-600 underline"
              >
                Zerar
              </button>
            </div>

            {/* Water progress bar */}
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${waterPercent}%` }}
              />
            </div>

            {/* Quick Add Water Buttons */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => onAddWater(250)}
                className="py-1.5 px-2 rounded-lg bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-semibold text-xs border border-cyan-200/60 transition-colors flex items-center justify-center gap-1"
              >
                +250 ml
              </button>
              <button
                onClick={() => onAddWater(500)}
                className="py-1.5 px-2 rounded-lg bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-semibold text-xs border border-cyan-200/60 transition-colors flex items-center justify-center gap-1"
              >
                +500 ml
              </button>
              <button
                onClick={() => onAddWater(750)}
                className="py-1.5 px-2 rounded-lg bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-semibold text-xs border border-cyan-200/60 transition-colors flex items-center justify-center gap-1"
              >
                +750 ml
              </button>
            </div>
          </div>

          {/* Quick Weight Progress Box */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Evolução de Peso</h2>
                  <p className="text-xs text-slate-500">Meta: {targetWeight} kg</p>
                </div>
              </div>
              <button
                onClick={onOpenWeightModal}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Registrar
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center py-1">
              <div>
                <span className="text-[11px] text-slate-400 block">Inicial</span>
                <span className="text-sm font-bold text-slate-700">{initialWeight} kg</span>
              </div>
              <div className="border-x border-slate-100">
                <span className="text-[11px] text-slate-400 block">Atual</span>
                <span className="text-base font-extrabold text-emerald-700">{currentWeight} kg</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Alvo</span>
                <span className="text-sm font-bold text-slate-700">{targetWeight} kg</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-slate-600">
                <span>Progresso até a meta</span>
                <span className="font-bold text-emerald-700">{weightProgressPercent}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${weightProgressPercent}%` }}
                />
              </div>
            </div>

            <button
              onClick={() => onNavigateTab('weight-tracker')}
              className="w-full py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg flex items-center justify-center gap-1 transition-colors"
            >
              Ver Gráfico Completo de Peso
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Column (2 cols): Active Meal Plan Details & Meals Breakdown */}
        <div className="space-y-6 lg:col-span-2">
          {/* Cardápio Ativo Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800">
                    CARDÁPIO ATIVO
                  </span>
                  <span className="text-xs text-slate-400">• Atualizado recentemente</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 font-heading mt-1">
                  {activeMealPlan.title}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeMealPlan.description}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onNavigateTab('meal-planner')}
                  className="px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200/60 transition-colors"
                >
                  Personalizar Alimentos
                </button>
                <button
                  onClick={onPrintMealPlan}
                  className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
                  title="Imprimir"
                >
                  <Printer className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* List of meals in the plan */}
            <div className="space-y-3">
              {activeMealPlan.meals.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-sm">
                  Nenhuma refeição cadastrada neste cardápio.{' '}
                  <button 
                    onClick={() => onNavigateTab('meal-planner')}
                    className="text-emerald-600 font-bold underline"
                  >
                    Adicionar refeições agora
                  </button>
                </div>
              ) : (
                activeMealPlan.meals.map((meal, index) => {
                  const mealKcal = meal.items.reduce((acc, i) => acc + (i.calories || 0), 0);
                  const mealProt = meal.items.reduce((acc, i) => acc + (i.protein || 0), 0);
                  const mealCarb = meal.items.reduce((acc, i) => acc + (i.carbs || 0), 0);
                  const mealFat = meal.items.reduce((acc, i) => acc + (i.fats || 0), 0);

                  return (
                    <div 
                      key={meal.id || index}
                      className="p-4 rounded-xl bg-slate-50/80 hover:bg-slate-50 border border-slate-200/70 transition-all space-y-2.5"
                    >
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center space-x-2.5">
                          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-700 text-white text-xs font-bold">
                            {index + 1}
                          </span>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900">
                              {meal.name}
                            </h4>
                            <div className="flex items-center space-x-2 text-[11px] text-slate-500">
                              <Clock className="w-3 h-3 text-slate-400" />
                              <span>Horário sugerido: {meal.suggestedTime}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 text-xs">
                          <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200">
                            {mealKcal} kcal
                          </span>
                          <span className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">
                            {mealProt.toFixed(0)}g P
                          </span>
                          <span className="text-[11px] text-blue-700 font-semibold bg-blue-50 px-1.5 py-0.5 rounded">
                            {mealCarb.toFixed(0)}g C
                          </span>
                          <span className="text-[11px] text-amber-700 font-semibold bg-amber-50 px-1.5 py-0.5 rounded">
                            {mealFat.toFixed(0)}g G
                          </span>
                        </div>
                      </div>

                      {/* Food items preview */}
                      <div className="pt-2 border-t border-slate-200/50 text-xs text-slate-600">
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {meal.items.map((item, itemIdx) => (
                            <li key={item.id || itemIdx} className="flex items-center justify-between pr-2 text-slate-700">
                              <span className="flex items-center gap-1.5 truncate">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                <span className="truncate">{item.foodName}</span>
                              </span>
                              <span className="text-slate-500 text-[11px] shrink-0 font-medium ml-2">
                                {item.portionUnit}
                              </span>
                            </li>
                          ))}
                        </ul>
                        {meal.notes && (
                          <p className="mt-2 text-[11px] text-slate-500 italic bg-white/80 p-1.5 rounded border border-slate-100">
                            💡 {meal.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => onNavigateTab('meal-planner')}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
              >
                Abrir Planejador de Cardápios Completo
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={onPrintMealPlan}
                className="inline-flex items-center text-xs font-semibold px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg transition-colors"
              >
                <Printer className="w-3.5 h-3.5 mr-1" />
                Imprimir Grade Completa
              </button>
            </div>
          </div>

          {/* Daily Sports Nutrition Tip by Andréia Teixeira */}
          <div className="bg-gradient-to-br from-emerald-50 via-teal-50/60 to-cyan-50 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-600/20">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-900 tracking-wider uppercase">
                    Orientação da Nutricionista Andréia Teixeira
                  </span>
                  <span className="text-[11px] text-emerald-700 font-medium">CRN-3 48.920</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  Consistência nos Macronutrientes e Descanso Neuromuscular
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  "Para quem pratica atividades intensas como musculação e crossfit, a ingestão proteica fracionada ao longo do dia (cerca de 25-40g por refeição) estimula repetidamente a síntese proteica miofibrilar. Nunca pule a hidratação pré e pós-treino!"
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-emerald-200/60 flex items-center justify-between flex-wrap gap-2 text-xs">
              <button 
                onClick={() => onNavigateTab('education-tips')}
                className="font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 underline underline-offset-2"
              >
                Ver todos os guias e dicas de nutrição esportiva
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onOpenContact}
                className="px-3 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-semibold transition-colors"
              >
                Falar com Andréia Teixeira
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
