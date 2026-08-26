import React, { useState } from 'react';
import { 
  Printer, 
  BookOpen, 
  Search, 
  Clock, 
  Users, 
  Flame, 
  Check, 
  Sparkles, 
  FileText, 
  Utensils, 
  Share2,
  ShieldCheck,
  Calendar,
  ChefHat
} from 'lucide-react';
import { MealPlan, Recipe, UserProfile } from '../types';
import { RECIPES_DATA, NUTRITIONIST_INFO } from '../data/mockData';
import { computeMealTotals, formatBRDate } from '../utils/nutritionCalculators';

interface RecipeAndPrintViewProps {
  activeMealPlan: MealPlan;
  userProfile: UserProfile;
  onPrintDocument: () => void;
}

export const RecipeAndPrintView: React.FC<RecipeAndPrintViewProps> = ({
  activeMealPlan,
  userProfile,
  onPrintDocument
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'print-plan' | 'recipes'>('print-plan');
  const [selectedRecipeCategory, setSelectedRecipeCategory] = useState<string>('Todos');
  const [recipeSearch, setRecipeSearch] = useState<string>('');
  const [selectedRecipeForModal, setSelectedRecipeForModal] = useState<Recipe | null>(null);

  const mealTotals = computeMealTotals(activeMealPlan.meals);

  const recipeCategories = ['Todos', 'Pré-Treino', 'Pós-Treino', 'Almoço & Jantar', 'Lanches Proteicos', 'Doces & Sobremesas Fit'];

  const filteredRecipes = RECIPES_DATA.filter(recipe => {
    const matchesCat = selectedRecipeCategory === 'Todos' || recipe.category === selectedRecipeCategory;
    const matchesSearch = recipe.title.toLowerCase().includes(recipeSearch.toLowerCase()) ||
                          recipe.ingredients.some(i => i.toLowerCase().includes(recipeSearch.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handlePrintRecipe = (recipe: Recipe) => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Selector Bar (No-Print) */}
      <div className="no-print bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
              Impressão de Cardápios & Livro de Receitas
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Gere documentos clínicos prontos para imprimir e consulte receitas balanceadas.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl text-xs font-bold text-slate-600 self-start sm:self-auto">
          <button
            onClick={() => setActiveSubTab('print-plan')}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeSubTab === 'print-plan'
                ? 'bg-white text-emerald-900 shadow-xs'
                : 'hover:text-slate-900'
            }`}
          >
            <Printer className="w-3.5 h-3.5 inline mr-1.5" />
            Cardápio Clínico Imprimível
          </button>
          <button
            onClick={() => setActiveSubTab('recipes')}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeSubTab === 'recipes'
                ? 'bg-white text-emerald-900 shadow-xs'
                : 'hover:text-slate-900'
            }`}
          >
            <ChefHat className="w-3.5 h-3.5 inline mr-1.5" />
            Livro de Receitas Fit ({RECIPES_DATA.length})
          </button>
        </div>
      </div>

      {/* Sub-tab 1: Formatted Printable Clinical Meal Plan */}
      {activeSubTab === 'print-plan' && (
        <div className="space-y-6">
          {/* Action Bar */}
          <div className="no-print flex items-center justify-between bg-emerald-50 p-4 rounded-xl border border-emerald-200">
            <div className="flex items-center space-x-2 text-xs text-emerald-900 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>
                Visualização do documento pronto para impressão em folha A4 ou PDF.
              </span>
            </div>
            <button
              onClick={onPrintDocument}
              className="inline-flex items-center px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-md transition-all"
            >
              <Printer className="w-4 h-4 mr-2" />
              Imprimir Cardápio Agora / Salvar PDF
            </button>
          </div>

          {/* Formatted Printable Sheet */}
          <div 
            id="printable-meal-plan"
            className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-300 shadow-lg max-w-4xl mx-auto text-slate-900 print:border-none print:shadow-none print:p-0 print:m-0"
          >
            {/* Header with Professional Branding */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b-2 border-slate-900 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-800 text-white flex items-center justify-center font-black text-xl">
                  AT
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 font-heading">
                    {NUTRITIONIST_INFO.name}
                  </h2>
                  <p className="text-xs font-semibold text-emerald-800">
                    {NUTRITIONIST_INFO.title} • {NUTRITIONIST_INFO.crn}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    E-mail: {NUTRITIONIST_INFO.email} | Instagram: {NUTRITIONIST_INFO.instagram}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right text-xs text-slate-600 bg-slate-50 sm:bg-transparent p-3 sm:p-0 rounded-lg sm:rounded-none w-full sm:w-auto">
                <p className="font-bold text-slate-900">PLANO ALIMENTAR PERSONALIZADO</p>
                <p>Data de Emissão: {formatBRDate(new Date().toISOString().split('T')[0])}</p>
                <p>Validade do Protocolo: 30 a 45 dias</p>
              </div>
            </div>

            {/* Patient & Prescription Meta */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 my-4 bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Paciente / Atleta</span>
                <strong className="text-slate-900 text-sm">{userProfile.name}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Modalidade Esportiva</span>
                <strong className="text-slate-900 text-sm">{userProfile.primarySport}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Objetivo Principal</span>
                <strong className="text-emerald-800 text-sm">{userProfile.goal}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Peso / Altura</span>
                <strong className="text-slate-900 text-sm">{userProfile.currentWeightKg} kg • {userProfile.heightCm} cm</strong>
              </div>
            </div>

            {/* Daily Caloric & Macro Summary Box */}
            <div className="mb-6 p-4 rounded-xl bg-emerald-900 text-white flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-300">
                  Resumo Diário Prescrito
                </span>
                <div className="text-2xl font-black font-heading">
                  {mealTotals.totalCalories} kcal
                  <span className="text-xs font-normal text-emerald-200 ml-2">/ dia</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <div className="text-center bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                  <span className="text-[10px] text-emerald-300 block">Proteínas</span>
                  <strong className="text-sm">{mealTotals.totalProtein}g</strong>
                  <span className="text-[9px] block text-slate-300">({(mealTotals.totalProtein / userProfile.currentWeightKg).toFixed(1)}g/kg)</span>
                </div>
                <div className="text-center bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                  <span className="text-[10px] text-emerald-300 block">Carboidratos</span>
                  <strong className="text-sm">{mealTotals.totalCarbs}g</strong>
                  <span className="text-[9px] block text-slate-300">({(mealTotals.totalCarbs / userProfile.currentWeightKg).toFixed(1)}g/kg)</span>
                </div>
                <div className="text-center bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                  <span className="text-[10px] text-emerald-300 block">Gorduras</span>
                  <strong className="text-sm">{mealTotals.totalFats}g</strong>
                  <span className="text-[9px] block text-slate-300">({(mealTotals.totalFats / userProfile.currentWeightKg).toFixed(1)}g/kg)</span>
                </div>
                <div className="text-center bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                  <span className="text-[10px] text-emerald-300 block">Água Mínima</span>
                  <strong className="text-sm">{userProfile.dailyWaterTargetMl || 3200} ml</strong>
                </div>
              </div>
            </div>

            {/* Meals Breakdown Tables */}
            <div className="space-y-6">
              {activeMealPlan.meals.map((meal, idx) => {
                const mealKcal = meal.items.reduce((a, b) => a + (b.calories || 0), 0);
                const mealProt = meal.items.reduce((a, b) => a + (b.protein || 0), 0);
                const mealCarb = meal.items.reduce((a, b) => a + (b.carbs || 0), 0);
                const mealFat = meal.items.reduce((a, b) => a + (b.fats || 0), 0);

                return (
                  <div key={meal.id} className="page-break-inside-avoid border border-slate-300 rounded-xl overflow-hidden">
                    <div className="bg-slate-100 px-4 py-2.5 flex items-center justify-between border-b border-slate-300">
                      <div className="flex items-center space-x-2">
                        <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                          {idx + 1}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900">
                          {meal.name}
                        </h4>
                        <span className="text-xs text-slate-500 font-medium">
                          ({meal.suggestedTime})
                        </span>
                      </div>

                      <div className="text-xs font-semibold text-slate-700 space-x-2">
                        <span><strong>{mealKcal}</strong> kcal</span>
                        <span className="text-emerald-800">{mealProt.toFixed(0)}g P</span>
                        <span className="text-blue-800">{mealCarb.toFixed(0)}g C</span>
                        <span className="text-amber-800">{mealFat.toFixed(0)}g G</span>
                      </div>
                    </div>

                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500 bg-slate-50/50 text-[10px] uppercase">
                          <th className="py-1.5 px-4 font-bold">Alimento</th>
                          <th className="py-1.5 px-2 font-bold text-center">Quantidade Prescrita</th>
                          <th className="py-1.5 px-2 font-bold text-right">Calorias</th>
                          <th className="py-1.5 px-2 font-bold text-right text-emerald-800">Proteína</th>
                          <th className="py-1.5 px-2 font-bold text-right text-blue-800">Carbos</th>
                          <th className="py-1.5 px-4 font-bold text-right text-amber-800">Gorduras</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {meal.items.map((item) => (
                          <tr key={item.id} className="text-slate-800">
                            <td className="py-2 px-4 font-medium">{item.foodName}</td>
                            <td className="py-2 px-2 text-center font-semibold">{item.portionGrams}g ({item.portionUnit})</td>
                            <td className="py-2 px-2 text-right">{item.calories} kcal</td>
                            <td className="py-2 px-2 text-right">{item.protein}g</td>
                            <td className="py-2 px-2 text-right">{item.carbs}g</td>
                            <td className="py-2 px-4 text-right">{item.fats}g</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {meal.notes && (
                      <div className="p-2.5 bg-amber-50/60 border-t border-amber-100 text-[11px] text-amber-900">
                        <strong>Orientação da Nutri:</strong> {meal.notes}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* General Guidelines & Professional Signature */}
            <div className="mt-8 pt-6 border-t-2 border-slate-300 page-break-inside-avoid space-y-4 text-xs text-slate-700">
              <h4 className="font-bold text-slate-900 uppercase tracking-wide">
                Diretrizes e Recomendações Gerais de Andréia Teixeira
              </h4>
              <ul className="list-disc list-inside space-y-1 text-slate-600">
                <li>Pese os alimentos prontos/cozidos utilizando balança digital culinária.</li>
                <li>Mantenha o consumo hídrico de no mínimo <strong>{userProfile.dailyWaterTargetMl || 3300}ml ao dia</strong>, fracionado ao longo de todas as horas do dia.</li>
                <li>Utilize temperos naturais à vontade: alho, cebola, cúrcuma, orégano, manjericão, limão e sal com moderação.</li>
                <li>Em caso de imprevistos ou viagens, consulte a <em>Tabela de Substituições Equivalentes</em> no aplicativo.</li>
                <li>Suplementação de Creatina: 5g diários, todos os dias de forma ininterrupta.</li>
              </ul>

              <div className="pt-8 flex justify-between items-end">
                <div>
                  <p className="text-[11px] text-slate-400">Documento emitido eletronicamente pela plataforma de Nutrição Esportiva.</p>
                </div>
                <div className="text-center">
                  <div className="w-48 border-b border-slate-400 mb-1" />
                  <p className="font-bold text-slate-900 text-xs">{NUTRITIONIST_INFO.name}</p>
                  <p className="text-[10px] text-slate-500">{NUTRITIONIST_INFO.crn}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sub-tab 2: Fit Recipe Book */}
      {activeSubTab === 'recipes' && (
        <div className="space-y-6">
          {/* Recipe search & category filters */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar receitas ou ingredientes..."
                  value={recipeSearch}
                  onChange={(e) => setRecipeSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="flex gap-1.5 overflow-x-auto w-full md:w-auto pb-1 text-xs">
                {recipeCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedRecipeCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-colors ${
                      selectedRecipeCategory === cat
                        ? 'bg-emerald-800 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Recipes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <div
                key={recipe.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
              >
                <div className="p-6 space-y-4">
                  {/* Category & Timing tag */}
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                      {recipe.category}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {recipe.prepTimeMinutes} min
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 font-heading leading-snug">
                    {recipe.title}
                  </h3>

                  <p className="text-xs text-emerald-800 font-semibold bg-emerald-50/80 p-2 rounded-lg border border-emerald-100">
                    ⚡ {recipe.sportFocus}
                  </p>

                  {/* Macro Badges */}
                  <div className="grid grid-cols-4 gap-1.5 text-center text-xs py-1 border-y border-slate-100">
                    <div className="p-1 rounded bg-slate-50">
                      <span className="text-[10px] text-slate-400 block">Kcal</span>
                      <strong className="text-slate-800">{recipe.calories}</strong>
                    </div>
                    <div className="p-1 rounded bg-emerald-50">
                      <span className="text-[10px] text-emerald-700 block">Prot</span>
                      <strong className="text-emerald-800">{recipe.protein}g</strong>
                    </div>
                    <div className="p-1 rounded bg-blue-50">
                      <span className="text-[10px] text-blue-700 block">Carb</span>
                      <strong className="text-blue-800">{recipe.carbs}g</strong>
                    </div>
                    <div className="p-1 rounded bg-amber-50">
                      <span className="text-[10px] text-amber-700 block">Gord</span>
                      <strong className="text-amber-800">{recipe.fats}g</strong>
                    </div>
                  </div>

                  {/* Ingredients Preview */}
                  <div className="space-y-1.5 text-xs text-slate-600">
                    <span className="font-bold text-slate-800 block text-[11px] uppercase">
                      Ingredientes Principais:
                    </span>
                    <ul className="space-y-1">
                      {recipe.ingredients.slice(0, 3).map((ing, i) => (
                        <li key={i} className="flex items-center gap-1.5 truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                          <span className="truncate">{ing}</span>
                        </li>
                      ))}
                      {recipe.ingredients.length > 3 && (
                        <li className="text-[11px] text-emerald-700 font-medium">
                          + {recipe.ingredients.length - 3} outros ingredientes...
                        </li>
                      )}
                    </ul>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedRecipeForModal(recipe)}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-900 underline"
                  >
                    Ver Modo de Preparo Completo
                  </button>

                  <button
                    onClick={() => {
                      setSelectedRecipeForModal(recipe);
                      setTimeout(() => window.print(), 200);
                    }}
                    className="p-2 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg border border-slate-200 transition-colors"
                    title="Imprimir esta receita"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Modal for full recipe details */}
          {selectedRecipeForModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
              <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-200 flex items-start justify-between bg-slate-50">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                      {selectedRecipeForModal.category} • {selectedRecipeForModal.prepTimeMinutes} min
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 font-heading mt-1">
                      {selectedRecipeForModal.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedRecipeForModal(null)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                  >
                    ✕
                  </button>
                </div>

                <div className="p-6 overflow-y-auto space-y-5 text-xs text-slate-700">
                  {/* Macros Banner */}
                  <div className="grid grid-cols-4 gap-2 text-center p-3 rounded-xl bg-slate-100">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Calorias</span>
                      <strong className="text-base text-slate-900">{selectedRecipeForModal.calories} kcal</strong>
                    </div>
                    <div>
                      <span className="text-emerald-700 block text-[10px]">Proteínas</span>
                      <strong className="text-base text-emerald-800">{selectedRecipeForModal.protein}g</strong>
                    </div>
                    <div>
                      <span className="text-blue-700 block text-[10px]">Carboidratos</span>
                      <strong className="text-base text-blue-800">{selectedRecipeForModal.carbs}g</strong>
                    </div>
                    <div>
                      <span className="text-amber-700 block text-[10px]">Gorduras</span>
                      <strong className="text-base text-amber-800">{selectedRecipeForModal.fats}g</strong>
                    </div>
                  </div>

                  {/* Ingredients */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide">
                      Ingredientes ({selectedRecipeForModal.ingredients.length})
                    </h4>
                    <ul className="space-y-1.5 pl-1">
                      {selectedRecipeForModal.ingredients.map((ing, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Instructions */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide">
                      Modo de Preparo Passo a Passo
                    </h4>
                    <ol className="space-y-2 pl-1">
                      {selectedRecipeForModal.instructions.map((step, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-emerald-800 text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Nutri Tip */}
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-1">
                    <span className="font-bold text-[11px] text-emerald-900 uppercase flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                      Orientação da Nutricionista Andréia Teixeira
                    </span>
                    <p className="italic leading-relaxed">{selectedRecipeForModal.nutriTip}</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedRecipeForModal(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg"
                  >
                    Fechar
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs"
                  >
                    <Printer className="w-3.5 h-3.5 mr-1.5" />
                    Imprimir Esta Receita
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
