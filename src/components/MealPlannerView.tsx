import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Check, 
  Printer, 
  Search, 
  Flame, 
  Clock, 
  Copy, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  FileText,
  Sliders,
  CheckCircle,
  Edit2,
  X
} from 'lucide-react';
import { MealPlan, Meal, MealItem, FoodItem, UserProfile, NutritionGoal, SportType } from '../types';
import { computeMealTotals, computeSingleMealTotal, calculateSuggestedMacros } from '../utils/nutritionCalculators';
import { NUTRITIONIST_INFO } from '../data/mockData';

interface MealPlannerViewProps {
  mealPlans: MealPlan[];
  activePlanId: string;
  foodDatabase: FoodItem[];
  userProfile: UserProfile;
  onSaveMealPlan: (plan: MealPlan) => void;
  onSetActivePlan: (planId: string) => void;
  onDeleteMealPlan: (planId: string) => void;
  onCreateNewPlan: (title?: string) => void;
  onAddCustomFood: (food: FoodItem) => void;
  onPrintPlan: (plan: MealPlan) => void;
}

export const MealPlannerView: React.FC<MealPlannerViewProps> = ({
  mealPlans,
  activePlanId,
  foodDatabase,
  userProfile,
  onSaveMealPlan,
  onSetActivePlan,
  onDeleteMealPlan,
  onCreateNewPlan,
  onAddCustomFood,
  onPrintPlan
}) => {
  // Current selected meal plan in the editor
  const [selectedPlanId, setSelectedPlanId] = useState<string>(activePlanId || (mealPlans[0]?.id ?? ''));
  const currentPlan = mealPlans.find(p => p.id === selectedPlanId) || mealPlans[0];

  // Local state for editing the current plan
  const [editingPlan, setEditingPlan] = useState<MealPlan>(currentPlan);

  // When selected plan changes, sync editingPlan
  React.useEffect(() => {
    const found = mealPlans.find(p => p.id === selectedPlanId);
    if (found) {
      setEditingPlan(JSON.parse(JSON.stringify(found)));
    }
  }, [selectedPlanId, mealPlans]);

  // Food Picker Modal State
  const [foodModalOpen, setFoodModalOpen] = useState(false);
  const [activeMealIdForFood, setActiveMealIdForFood] = useState<string | null>(null);
  const [foodSearchQuery, setFoodSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedFoodForAdd, setSelectedFoodForAdd] = useState<FoodItem | null>(null);
  const [portionInputGrams, setPortionInputGrams] = useState<number>(100);

  // Custom Food Creator Modal State
  const [customFoodModalOpen, setCustomFoodModalOpen] = useState(false);
  const [newFoodName, setNewFoodName] = useState('');
  const [newFoodCategory, setNewFoodCategory] = useState<FoodItem['category']>('Proteínas');
  const [newFoodGrams, setNewFoodGrams] = useState(100);
  const [newFoodUnit, setNewFoodUnit] = useState('100g');
  const [newFoodKcal, setNewFoodKcal] = useState(150);
  const [newFoodProt, setNewFoodProt] = useState(25);
  const [newFoodCarb, setNewFoodCarb] = useState(0);
  const [newFoodFat, setNewFoodFat] = useState(3);

  // Meal Creator Modal
  const [newMealName, setNewMealName] = useState('');
  const [newMealTime, setNewMealTime] = useState('15:00');
  const [showAddMealForm, setShowAddMealForm] = useState(false);

  // Macro target settings panel toggle
  const [showMacroSettings, setShowMacroSettings] = useState(false);

  if (!editingPlan) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-slate-200">
        <p className="text-slate-600 mb-4">Nenhum cardápio disponível.</p>
        <button
          onClick={() => onCreateNewPlan('Meu Novo Cardápio Fitness')}
          className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl"
        >
          Criar Novo Cardápio
        </button>
      </div>
    );
  }

  // Totals calculations
  const totals = computeMealTotals(editingPlan.meals);
  const targetKcal = editingPlan.targetCalories || 2000;
  const targetProt = editingPlan.targetProteinGrams || 160;
  const targetCarb = editingPlan.targetCarbsGrams || 200;
  const targetFat = editingPlan.targetFatsGrams || 60;

  const diffKcal = totals.totalCalories - targetKcal;
  const diffProt = Number((totals.totalProtein - targetProt).toFixed(1));
  const diffCarb = Number((totals.totalCarbs - targetCarb).toFixed(1));
  const diffFat = Number((totals.totalFats - targetFat).toFixed(1));

  // Handler to update the whole plan
  const handleSaveCurrentPlan = () => {
    const updated = {
      ...editingPlan,
      updatedAt: new Date().toISOString().split('T')[0]
    };
    onSaveMealPlan(updated);
  };

  // Add meal item
  const handleOpenAddFood = (mealId: string) => {
    setActiveMealIdForFood(mealId);
    setSelectedFoodForAdd(null);
    setPortionInputGrams(100);
    setFoodSearchQuery('');
    setFoodModalOpen(true);
  };

  const handleConfirmAddFood = () => {
    if (!selectedFoodForAdd || !activeMealIdForFood) return;

    const ratio = portionInputGrams / selectedFoodForAdd.servingGrams;
    const newItem: MealItem = {
      id: 'mi-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      foodId: selectedFoodForAdd.id,
      foodName: selectedFoodForAdd.name,
      portionGrams: portionInputGrams,
      portionUnit: `${portionInputGrams}g (${(ratio * 1).toFixed(1)}x porção)`,
      calories: Math.round(selectedFoodForAdd.calories * ratio),
      protein: Number((selectedFoodForAdd.protein * ratio).toFixed(1)),
      carbs: Number((selectedFoodForAdd.carbs * ratio).toFixed(1)),
      fats: Number((selectedFoodForAdd.fats * ratio).toFixed(1))
    };

    const updatedMeals = editingPlan.meals.map(m => {
      if (m.id === activeMealIdForFood) {
        return {
          ...m,
          items: [...m.items, newItem]
        };
      }
      return m;
    });

    const updatedPlan = { ...editingPlan, meals: updatedMeals };
    setEditingPlan(updatedPlan);
    onSaveMealPlan(updatedPlan);
    setFoodModalOpen(false);
  };

  // Remove meal item
  const handleRemoveMealItem = (mealId: string, itemId: string) => {
    const updatedMeals = editingPlan.meals.map(m => {
      if (m.id === mealId) {
        return {
          ...m,
          items: m.items.filter(i => i.id !== itemId)
        };
      }
      return m;
    });
    const updatedPlan = { ...editingPlan, meals: updatedMeals };
    setEditingPlan(updatedPlan);
    onSaveMealPlan(updatedPlan);
  };

  // Add new meal slot
  const handleAddNewMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMealName.trim()) return;

    const newMeal: Meal = {
      id: 'm-' + Date.now(),
      name: newMealName.trim(),
      suggestedTime: newMealTime,
      type: 'outro',
      items: [],
      notes: ''
    };

    const updatedPlan = {
      ...editingPlan,
      meals: [...editingPlan.meals, newMeal]
    };

    setEditingPlan(updatedPlan);
    onSaveMealPlan(updatedPlan);
    setNewMealName('');
    setShowAddMealForm(false);
  };

  // Remove meal slot
  const handleRemoveMeal = (mealId: string) => {
    if (confirm('Tem certeza que deseja remover esta refeição inteira?')) {
      const updatedPlan = {
        ...editingPlan,
        meals: editingPlan.meals.filter(m => m.id !== mealId)
      };
      setEditingPlan(updatedPlan);
      onSaveMealPlan(updatedPlan);
    }
  };

  // Create custom food
  const handleCreateCustomFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFoodName.trim()) return;

    const newFood: FoodItem = {
      id: 'cf-' + Date.now(),
      name: newFoodName.trim(),
      category: newFoodCategory,
      servingGrams: Number(newFoodGrams) || 100,
      servingUnit: newFoodUnit || `${newFoodGrams}g`,
      calories: Number(newFoodKcal) || 0,
      protein: Number(newFoodProt) || 0,
      carbs: Number(newFoodCarb) || 0,
      fats: Number(newFoodFat) || 0,
      isCustom: true
    };

    onAddCustomFood(newFood);
    setCustomFoodModalOpen(false);
    setSelectedFoodForAdd(newFood);
    setPortionInputGrams(newFood.servingGrams);
  };

  // Auto-calculate suggested macros based on plan goal and weight
  const handleRecalculateMacros = () => {
    const suggested = calculateSuggestedMacros(userProfile.currentWeightKg, editingPlan.targetCalories, editingPlan.goal);
    const updatedPlan = {
      ...editingPlan,
      targetProteinGrams: suggested.proteinGrams,
      targetCarbsGrams: suggested.carbsGrams,
      targetFatsGrams: suggested.fatsGrams
    };
    setEditingPlan(updatedPlan);
    onSaveMealPlan(updatedPlan);
  };

  // Categories list for filtering
  const categories = ['Todos', 'Proteínas', 'Carboidratos', 'Gorduras Boas', 'Frutas', 'Vegetais & Saladas', 'Laticínios & Ovos', 'Suplementos', 'Bebidas'];

  // Filtered food database
  const filteredFoods = foodDatabase.filter(food => {
    const matchesCategory = selectedCategory === 'Todos' || food.category === selectedCategory;
    const matchesSearch = food.name.toLowerCase().includes(foodSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header & Plan Switcher */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">
                PLANEJADOR NUTRICIONAL
              </span>
              {editingPlan.id === activePlanId && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-teal-600 text-white">
                  <Check className="w-3 h-3 mr-1" />
                  Plano Ativo no Painel
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading mt-1">
              Gestão de Cardápios & Metas Calóricas
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Prescrição e distribuição de macronutrientes por <strong className="text-slate-800">{NUTRITIONIST_INFO.name}</strong>
            </p>
          </div>

          {/* Plan Selector & Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedPlanId}
              onChange={(e) => setSelectedPlanId(e.target.value)}
              className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              {mealPlans.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.title} {plan.id === activePlanId ? '★ (Ativo)' : ''}
                </option>
              ))}
            </select>

            {editingPlan.id !== activePlanId && (
              <button
                onClick={() => onSetActivePlan(editingPlan.id)}
                className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
              >
                Definir como Ativo
              </button>
            )}

            <button
              onClick={() => onCreateNewPlan('Novo Cardápio Personalizado')}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-all"
            >
              <Plus className="w-3.5 h-3.5 inline mr-1" />
              Criar Outro Cardápio
            </button>

            <button
              onClick={() => onPrintPlan(editingPlan)}
              className="p-2 text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl"
              title="Imprimir este cardápio"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Editable Plan Title and Description */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
          <div className="md:col-span-2 space-y-1">
            <label className="text-[11px] font-bold text-slate-500 uppercase">Título do Cardápio</label>
            <input
              type="text"
              value={editingPlan.title}
              onChange={(e) => {
                const up = { ...editingPlan, title: e.target.value };
                setEditingPlan(up);
                onSaveMealPlan(up);
              }}
              className="w-full px-3 py-1.5 text-sm font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-500 uppercase">Objetivo & Esporte</label>
            <div className="flex gap-2">
              <select
                value={editingPlan.goal}
                onChange={(e) => {
                  const up = { ...editingPlan, goal: e.target.value as NutritionGoal };
                  setEditingPlan(up);
                  onSaveMealPlan(up);
                }}
                className="w-1/2 px-2 py-1.5 text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                <option value="Emagrecimento & Definição">Emagrecimento & Definição</option>
                <option value="Hipertrofia & Ganho de Massa">Hipertrofia & Massa</option>
                <option value="Performance & Resistência">Performance & Resistência</option>
                <option value="Recomposição Corporal">Recomposição Corporal</option>
                <option value="Manutenção & Saúde">Manutenção & Saúde</option>
              </select>
              <select
                value={editingPlan.sport}
                onChange={(e) => {
                  const up = { ...editingPlan, sport: e.target.value as SportType };
                  setEditingPlan(up);
                  onSaveMealPlan(up);
                }}
                className="w-1/2 px-2 py-1.5 text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                <option value="Musculação / Hipertrofia">Musculação</option>
                <option value="CrossFit & Funcional">CrossFit</option>
                <option value="Corrida / Atletismo">Corrida</option>
                <option value="Ciclismo">Ciclismo</option>
                <option value="Natação">Natação</option>
                <option value="Artes Marciais / Lutas">Lutas</option>
                <option value="Outro">Outro</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Target Macros vs Current Plan Dashboard Bar */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-emerald-950 text-white rounded-2xl p-6 shadow-md border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <div className="flex items-center space-x-2">
              <Flame className="w-5 h-5 text-emerald-400" />
              <h2 className="text-base font-bold tracking-tight">
                Balanço Nutricional em Tempo Real
              </h2>
            </div>
            <p className="text-xs text-slate-300">
              Comparativo entre as metas prescritas e os alimentos somados neste cardápio
            </p>
          </div>

          <button
            onClick={() => setShowMacroSettings(!showMacroSettings)}
            className="inline-flex items-center px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold border border-white/15 transition-colors"
          >
            <Sliders className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
            {showMacroSettings ? 'Ocultar Metas' : 'Ajustar Metas de Calorias & Macros'}
          </button>
        </div>

        {/* Macro Settings Collapsible Box */}
        {showMacroSettings && (
          <div className="p-4 rounded-xl bg-black/30 border border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 animate-in fade-in duration-150">
            <div>
              <label className="text-[11px] text-slate-300 font-medium block">Calorias Alvo (kcal)</label>
              <input
                type="number"
                value={editingPlan.targetCalories}
                onChange={(e) => {
                  const val = Number(e.target.value) || 0;
                  const up = { ...editingPlan, targetCalories: val };
                  setEditingPlan(up);
                  onSaveMealPlan(up);
                }}
                className="w-full mt-1 px-2.5 py-1.5 bg-white/10 border border-white/20 rounded-lg text-white font-bold text-sm"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-300 font-medium block">Proteínas Alvo (g)</label>
              <input
                type="number"
                value={editingPlan.targetProteinGrams}
                onChange={(e) => {
                  const val = Number(e.target.value) || 0;
                  const up = { ...editingPlan, targetProteinGrams: val };
                  setEditingPlan(up);
                  onSaveMealPlan(up);
                }}
                className="w-full mt-1 px-2.5 py-1.5 bg-white/10 border border-white/20 rounded-lg text-white font-bold text-sm"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-300 font-medium block">Carboidratos Alvo (g)</label>
              <input
                type="number"
                value={editingPlan.targetCarbsGrams}
                onChange={(e) => {
                  const val = Number(e.target.value) || 0;
                  const up = { ...editingPlan, targetCarbsGrams: val };
                  setEditingPlan(up);
                  onSaveMealPlan(up);
                }}
                className="w-full mt-1 px-2.5 py-1.5 bg-white/10 border border-white/20 rounded-lg text-white font-bold text-sm"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-300 font-medium block">Gorduras Alvo (g)</label>
              <input
                type="number"
                value={editingPlan.targetFatsGrams}
                onChange={(e) => {
                  const val = Number(e.target.value) || 0;
                  const up = { ...editingPlan, targetFatsGrams: val };
                  setEditingPlan(up);
                  onSaveMealPlan(up);
                }}
                className="w-full mt-1 px-2.5 py-1.5 bg-white/10 border border-white/20 rounded-lg text-white font-bold text-sm"
              />
            </div>

            <div className="col-span-2 sm:col-span-4 flex items-center justify-between pt-2 border-t border-white/10">
              <span className="text-xs text-slate-300">
                Peso atual de referência: <strong>{userProfile.currentWeightKg} kg</strong>
              </span>
              <button
                onClick={handleRecalculateMacros}
                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Calcular Macros Ideais Automaticamente
              </button>
            </div>
          </div>
        )}

        {/* Real-time Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* Calories */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Calorias Totais</span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                Math.abs(diffKcal) <= 50 ? 'bg-emerald-500/20 text-emerald-300' : diffKcal < 0 ? 'bg-amber-500/20 text-amber-300' : 'bg-rose-500/20 text-rose-300'
              }`}>
                {diffKcal === 0 ? 'Exato' : diffKcal > 0 ? `+${diffKcal} kcal` : `${diffKcal} kcal`}
              </span>
            </div>
            <div className="text-2xl font-black text-white font-heading">
              {totals.totalCalories}
              <span className="text-xs font-normal text-slate-400 ml-1">/ {targetKcal} kcal</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-emerald-400 h-full rounded-full" 
                style={{ width: `${Math.min(100, (totals.totalCalories / (targetKcal || 1)) * 100)}%` }}
              />
            </div>
          </div>

          {/* Proteins */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Proteínas (P)</span>
              <span className="text-[10px] text-emerald-400 font-bold">
                {(totals.totalProtein / userProfile.currentWeightKg).toFixed(1)} g/kg
              </span>
            </div>
            <div className="text-2xl font-black text-white font-heading">
              {totals.totalProtein}g
              <span className="text-xs font-normal text-slate-400 ml-1">/ {targetProt}g</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full" 
                style={{ width: `${Math.min(100, (totals.totalProtein / (targetProt || 1)) * 100)}%` }}
              />
            </div>
          </div>

          {/* Carbs */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Carboidratos (C)</span>
              <span className="text-[10px] text-blue-400 font-bold">
                {(totals.totalCarbs / userProfile.currentWeightKg).toFixed(1)} g/kg
              </span>
            </div>
            <div className="text-2xl font-black text-white font-heading">
              {totals.totalCarbs}g
              <span className="text-xs font-normal text-slate-400 ml-1">/ {targetCarb}g</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-blue-400 h-full rounded-full" 
                style={{ width: `${Math.min(100, (totals.totalCarbs / (targetCarb || 1)) * 100)}%` }}
              />
            </div>
          </div>

          {/* Fats */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Gorduras Boas (G)</span>
              <span className="text-[10px] text-amber-400 font-bold">
                {(totals.totalFats / userProfile.currentWeightKg).toFixed(1)} g/kg
              </span>
            </div>
            <div className="text-2xl font-black text-white font-heading">
              {totals.totalFats}g
              <span className="text-xs font-normal text-slate-400 ml-1">/ {targetFat}g</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-amber-400 h-full rounded-full" 
                style={{ width: `${Math.min(100, (totals.totalFats / (targetFat || 1)) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Meals List Container */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 font-heading">
            Refeições do Cardápio ({editingPlan.meals.length})
          </h3>
          
          <button
            onClick={() => setShowAddMealForm(true)}
            className="inline-flex items-center px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Adicionar Nova Refeição
          </button>
        </div>

        {/* Add Meal Form modal / inline */}
        {showAddMealForm && (
          <form onSubmit={handleAddNewMeal} className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex flex-wrap items-center gap-3">
            <div className="flex-1 min-w-[200px]">
              <label className="text-[11px] font-bold text-emerald-900 block mb-1">Nome da Refeição</label>
              <input
                type="text"
                placeholder="Ex: Lanche da Manhã, Pré-Treino 2, Ceia..."
                value={newMealName}
                onChange={(e) => setNewMealName(e.target.value)}
                required
                className="w-full px-3 py-1.5 bg-white border border-emerald-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="w-32">
              <label className="text-[11px] font-bold text-emerald-900 block mb-1">Horário Sugerido</label>
              <input
                type="time"
                value={newMealTime}
                onChange={(e) => setNewMealTime(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-emerald-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="flex items-end gap-2 pt-5">
              <button
                type="submit"
                className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg"
              >
                Salvar Refeição
              </button>
              <button
                type="button"
                onClick={() => setShowAddMealForm(false)}
                className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg"
              >
                Cancelar
              </button>
            </div>
          </form>
        )}

        {/* Meal cards */}
        {editingPlan.meals.map((meal, mealIndex) => {
          const mealTotalsSingle = computeSingleMealTotal(meal);
          const mealKcalShare = totals.totalCalories > 0 
            ? Math.round((mealTotalsSingle.calories / totals.totalCalories) * 100)
            : 0;

          return (
            <div 
              key={meal.id} 
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden transition-all"
            >
              {/* Meal Card Header */}
              <div className="p-4 sm:p-5 bg-slate-50/90 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                    {mealIndex + 1}
                  </span>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-base font-bold text-slate-900 font-heading">
                        {meal.name}
                      </h4>
                      <span className="text-xs text-slate-500 flex items-center gap-1 font-medium bg-white px-2 py-0.5 rounded border border-slate-200">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {meal.suggestedTime}
                      </span>
                    </div>
                    {meal.notes && (
                      <p className="text-xs text-slate-500 italic mt-0.5">
                        {meal.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Meal Macro Summary & Actions */}
                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <div className="flex items-center space-x-1.5 text-xs">
                    <span className="font-extrabold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                      {mealTotalsSingle.calories} kcal ({mealKcalShare}%)
                    </span>
                    <span className="font-semibold text-emerald-800 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200/60">
                      {mealTotalsSingle.protein}g P
                    </span>
                    <span className="font-semibold text-blue-800 bg-blue-50 px-2 py-1 rounded-lg border border-blue-200/60">
                      {mealTotalsSingle.carbs}g C
                    </span>
                    <span className="font-semibold text-amber-800 bg-amber-50 px-2 py-1 rounded-lg border border-amber-200/60">
                      {mealTotalsSingle.fats}g G
                    </span>
                  </div>

                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleOpenAddFood(meal.id)}
                      className="inline-flex items-center px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors shadow-2xs"
                    >
                      <Plus className="w-3.5 h-3.5 mr-1" />
                      Alimento
                    </button>
                    <button
                      onClick={() => handleRemoveMeal(meal.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Excluir Refeição"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="p-4 sm:p-5">
                {meal.items.length === 0 ? (
                  <div className="py-6 text-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-xl">
                    Nenhum alimento cadastrado nesta refeição.{' '}
                    <button
                      onClick={() => handleOpenAddFood(meal.id)}
                      className="text-emerald-600 font-bold hover:underline"
                    >
                      Adicionar alimento agora
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px]">
                          <th className="pb-2 font-bold">Alimento / Item</th>
                          <th className="pb-2 font-bold text-center">Porção / Peso</th>
                          <th className="pb-2 font-bold text-right">Calorias</th>
                          <th className="pb-2 font-bold text-right text-emerald-700">Proteína</th>
                          <th className="pb-2 font-bold text-right text-blue-700">Carboidratos</th>
                          <th className="pb-2 font-bold text-right text-amber-700">Gorduras</th>
                          <th className="pb-2 font-bold text-center">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {meal.items.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-2.5 pr-3 font-semibold text-slate-800">
                              {item.foodName}
                            </td>
                            <td className="py-2.5 px-2 text-center text-slate-600">
                              <span className="bg-slate-100 px-2 py-0.5 rounded font-medium">
                                {item.portionGrams}g
                              </span>
                            </td>
                            <td className="py-2.5 px-2 text-right font-bold text-slate-800">
                              {item.calories} kcal
                            </td>
                            <td className="py-2.5 px-2 text-right font-semibold text-emerald-700">
                              {item.protein}g
                            </td>
                            <td className="py-2.5 px-2 text-right font-semibold text-blue-700">
                              {item.carbs}g
                            </td>
                            <td className="py-2.5 px-2 text-right font-semibold text-amber-700">
                              {item.fats}g
                            </td>
                            <td className="py-2.5 pl-2 text-center">
                              <button
                                onClick={() => handleRemoveMealItem(meal.id, item.id)}
                                className="p-1 text-slate-400 hover:text-rose-600 rounded"
                                title="Remover Alimento"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Food Picker Modal */}
      {foodModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  Adicionar Alimento à Refeição
                </h3>
                <p className="text-xs text-slate-500">
                  Tabela TACO & Nutrição Esportiva ({filteredFoods.length} itens encontrados)
                </p>
              </div>
              <button
                onClick={() => setFoodModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search & Category Filter */}
            <div className="p-4 border-b border-slate-100 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar alimentos (ex: frango, ovos, batata doce, aveia, whey...)"
                  value={foodSearchQuery}
                  onChange={(e) => setFoodSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              {/* Category pills */}
              <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition-colors ${
                      selectedCategory === cat
                        ? 'bg-emerald-700 text-white font-bold shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Food List */}
            <div className="flex-1 overflow-y-auto p-4 divide-y divide-slate-100 max-h-72">
              {filteredFoods.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  Nenhum alimento encontrado com este termo.{' '}
                  <button
                    onClick={() => {
                      setFoodModalOpen(false);
                      setCustomFoodModalOpen(true);
                    }}
                    className="text-emerald-700 font-bold underline"
                  >
                    Cadastrar Alimento Personalizado
                  </button>
                </div>
              ) : (
                filteredFoods.map((food) => {
                  const isSelected = selectedFoodForAdd?.id === food.id;
                  return (
                    <div
                      key={food.id}
                      onClick={() => {
                        setSelectedFoodForAdd(food);
                        setPortionInputGrams(food.servingGrams);
                      }}
                      className={`p-3 rounded-xl cursor-pointer flex items-center justify-between transition-all ${
                        isSelected 
                          ? 'bg-emerald-50 border border-emerald-300 ring-1 ring-emerald-400' 
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xs text-slate-900">{food.name}</span>
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-500">
                            {food.category}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          Porção padrão: {food.servingUnit} ({food.servingGrams}g)
                        </p>
                      </div>

                      <div className="text-right text-xs">
                        <div className="font-bold text-slate-800">{food.calories} kcal</div>
                        <div className="text-[10px] text-slate-500 space-x-1">
                          <span className="text-emerald-700 font-semibold">{food.protein}g P</span>
                          <span className="text-blue-700 font-semibold">{food.carbs}g C</span>
                          <span className="text-amber-700 font-semibold">{food.fats}g G</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Portion Adjuster and Confirm Footer */}
            {selectedFoodForAdd && (
              <div className="p-4 bg-emerald-50/80 border-t border-emerald-200 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold text-emerald-950 block">
                      Ajustar Peso / Porção: {selectedFoodForAdd.name}
                    </span>
                    <p className="text-[11px] text-emerald-800">
                      Calculado proporcionalmente para a quantidade desejada
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      min="1"
                      max="2000"
                      value={portionInputGrams}
                      onChange={(e) => setPortionInputGrams(Number(e.target.value) || 1)}
                      className="w-24 px-3 py-1.5 bg-white border border-emerald-300 rounded-lg text-sm font-bold text-slate-900 text-center"
                    />
                    <span className="text-xs font-semibold text-slate-700">gramas (g)</span>
                  </div>
                </div>

                {/* Live calculation for adjusted portion */}
                {(() => {
                  const ratio = portionInputGrams / selectedFoodForAdd.servingGrams;
                  const cKcal = Math.round(selectedFoodForAdd.calories * ratio);
                  const cProt = (selectedFoodForAdd.protein * ratio).toFixed(1);
                  const cCarb = (selectedFoodForAdd.carbs * ratio).toFixed(1);
                  const cFat = (selectedFoodForAdd.fats * ratio).toFixed(1);

                  return (
                    <div className="flex items-center justify-between pt-2 border-t border-emerald-200/60">
                      <div className="flex items-center space-x-2 text-xs">
                        <span className="font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-emerald-200">
                          {cKcal} kcal
                        </span>
                        <span className="text-emerald-800 font-semibold">{cProt}g P</span>
                        <span className="text-blue-800 font-semibold">{cCarb}g C</span>
                        <span className="text-amber-800 font-semibold">{cFat}g G</span>
                      </div>

                      <button
                        onClick={handleConfirmAddFood}
                        className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                      >
                        Confirmar e Inserir na Refeição
                      </button>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Bottom button for custom food */}
            <div className="p-3 border-t border-slate-100 flex items-center justify-between text-xs bg-slate-50">
              <button
                onClick={() => {
                  setFoodModalOpen(false);
                  setCustomFoodModalOpen(true);
                }}
                className="text-emerald-700 font-bold hover:underline"
              >
                + Não achou? Cadastrar Alimento Customizado
              </button>
              <button
                onClick={() => setFoodModalOpen(false)}
                className="text-slate-500 hover:text-slate-700"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Food Creation Modal */}
      {customFoodModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <form onSubmit={handleCreateCustomFood} className="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-slate-200 overflow-hidden space-y-4 p-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Cadastrar Novo Alimento
              </h3>
              <button
                type="button"
                onClick={() => setCustomFoodModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Nome do Alimento / Marca</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Iogurte Grego Zero Marca X"
                  value={newFoodName}
                  onChange={(e) => setNewFoodName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Categoria</label>
                  <select
                    value={newFoodCategory}
                    onChange={(e) => setNewFoodCategory(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value="Proteínas">Proteínas</option>
                    <option value="Carboidratos">Carboidratos</option>
                    <option value="Gorduras Boas">Gorduras Boas</option>
                    <option value="Frutas">Frutas</option>
                    <option value="Vegetais & Saladas">Vegetais & Saladas</option>
                    <option value="Laticínios & Ovos">Laticínios & Ovos</option>
                    <option value="Suplementos">Suplementos</option>
                    <option value="Bebidas">Bebidas</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Porção Referência (g)</label>
                  <input
                    type="number"
                    value={newFoodGrams}
                    onChange={(e) => setNewFoodGrams(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Calorias</label>
                  <input
                    type="number"
                    value={newFoodKcal}
                    onChange={(e) => setNewFoodKcal(Number(e.target.value))}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="font-bold text-emerald-700 block mb-1">Proteína (g)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newFoodProt}
                    onChange={(e) => setNewFoodProt(Number(e.target.value))}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-emerald-700"
                  />
                </div>
                <div>
                  <label className="font-bold text-blue-700 block mb-1">Carbos (g)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newFoodCarb}
                    onChange={(e) => setNewFoodCarb(Number(e.target.value))}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-blue-700"
                  />
                </div>
                <div>
                  <label className="font-bold text-amber-700 block mb-1">Gorduras (g)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newFoodFat}
                    onChange={(e) => setNewFoodFat(Number(e.target.value))}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-amber-700"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCustomFoodModalOpen(false)}
                className="px-3 py-2 text-xs text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg shadow-xs"
              >
                Salvar Alimento
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
