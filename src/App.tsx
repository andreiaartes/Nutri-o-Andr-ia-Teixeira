import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Mail, 
  ShieldCheck, 
  Sparkles, 
  Printer, 
  RefreshCw,
  Award,
  BookOpen
} from 'lucide-react';
import { UserProfile, MealPlan, WeightLogEntry, FoodItem } from './types';
import { StorageService } from './services/storageService';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { MealPlannerView } from './components/MealPlannerView';
import { WeightTrackerView } from './components/WeightTrackerView';
import { RecipeAndPrintView } from './components/RecipeAndPrintView';
import { EducationAndTipsView } from './components/EducationAndTipsView';
import { AthleteProfileModal } from './components/AthleteProfileModal';
import { ContactAndSupportModal } from './components/ContactAndSupportModal';
import { NUTRITIONIST_INFO } from './data/mockData';

export function App() {
  // Navigation tab state
  const [activeTab, setActiveTab] = useState<'dashboard' | 'planner' | 'weight' | 'recipes' | 'education'>('dashboard');

  // Core application data state initialized from durable localStorage
  const [userProfile, setUserProfile] = useState<UserProfile>(() => StorageService.getUserProfile());
  const [mealPlans, setMealPlans] = useState<MealPlan[]>(() => StorageService.getMealPlans());
  const [activeMealPlanId, setActiveMealPlanId] = useState<string>(() => StorageService.getActiveMealPlanId());
  const [weightLogs, setWeightLogs] = useState<WeightLogEntry[]>(() => StorageService.getWeightLogs());
  const [dailyWaterMl, setDailyWaterMl] = useState<number>(() => StorageService.getDailyWater());
  const [foodDatabase, setFoodDatabase] = useState<FoodItem[]>(() => StorageService.getFoodDatabase());

  // Modal dialog states
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Active meal plan reference
  const activeMealPlan = mealPlans.find(p => p.id === activeMealPlanId) || mealPlans[0] || {
    id: 'mp-default',
    title: 'Cardápio Padrão',
    description: 'Plano alimentar esportivo equilibrado',
    targetCalories: userProfile.targetCalories,
    targetProteinGrams: userProfile.targetProteinGrams,
    targetCarbsGrams: userProfile.targetCarbsGrams,
    targetFatsGrams: userProfile.targetFatsGrams,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isFavorite: true,
    meals: []
  };

  // Profile update handler
  const handleSaveProfile = (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
    StorageService.saveUserProfile(updatedProfile);
  };

  // Meal Plan update handler
  const handleSaveMealPlan = (updatedPlan: MealPlan) => {
    StorageService.saveMealPlan(updatedPlan);
    setMealPlans(StorageService.getMealPlans());
  };

  // Select active plan handler
  const handleSelectActivePlan = (planId: string) => {
    setActiveMealPlanId(planId);
    StorageService.setActiveMealPlanId(planId);
  };

  // Create new plan handler
  const handleCreateNewMealPlan = (newPlan: MealPlan) => {
    StorageService.saveMealPlan(newPlan);
    StorageService.setActiveMealPlanId(newPlan.id);
    setMealPlans(StorageService.getMealPlans());
    setActiveMealPlanId(newPlan.id);
  };

  // Delete plan handler
  const handleDeleteMealPlan = (planId: string) => {
    StorageService.deleteMealPlan(planId);
    const updatedPlans = StorageService.getMealPlans();
    setMealPlans(updatedPlans);
    if (activeMealPlanId === planId && updatedPlans.length > 0) {
      setActiveMealPlanId(updatedPlans[0].id);
      StorageService.setActiveMealPlanId(updatedPlans[0].id);
    }
  };

  // Add weight log entry handler
  const handleAddWeightLog = (entry: WeightLogEntry) => {
    const updatedLogs = StorageService.addWeightLog(entry);
    setWeightLogs(updatedLogs);

    // If this log is newer than previous, update currentWeight in user profile
    const sorted = [...updatedLogs].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const latest = sorted[sorted.length - 1];
    if (latest && latest.weightKg !== userProfile.currentWeightKg) {
      const updatedProf = { ...userProfile, currentWeightKg: latest.weightKg };
      setUserProfile(updatedProf);
      StorageService.saveUserProfile(updatedProf);
    }
  };

  // Delete weight log handler
  const handleDeleteWeightLog = (id: string) => {
    const updatedLogs = StorageService.deleteWeightLog(id);
    setWeightLogs(updatedLogs);
  };

  // Water intake updater
  const handleUpdateWater = (ml: number) => {
    setDailyWaterMl(ml);
    StorageService.saveDailyWater(ml);
  };

  // Custom food creator
  const handleAddCustomFood = (food: FoodItem) => {
    const updatedList = StorageService.addFoodItem(food);
    setFoodDatabase(updatedList);
  };

  // Document print trigger
  const handlePrintDocument = () => {
    window.print();
  };

  // Reset demo data handler
  const handleResetData = () => {
    if (window.confirm('Deseja restaurar os dados de exemplo recomendados pela Nutricionista Andréia Teixeira?')) {
      StorageService.resetToDefaults();
      setUserProfile(StorageService.getUserProfile());
      setMealPlans(StorageService.getMealPlans());
      setActiveMealPlanId(StorageService.getActiveMealPlanId());
      setWeightLogs(StorageService.getWeightLogs());
      setDailyWaterMl(StorageService.getDailyWater());
      setFoodDatabase(StorageService.getFoodDatabase());
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans selection:bg-emerald-200 selection:text-emerald-900">
      {/* Top Professional Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        userProfile={userProfile}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onOpenContactModal={() => setIsContactModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            userProfile={userProfile}
            activeMealPlan={activeMealPlan}
            weightLogs={weightLogs}
            dailyWaterMl={dailyWaterMl}
            onUpdateWater={handleUpdateWater}
            onNavigateTab={setActiveTab}
            onOpenProfileModal={() => setIsProfileModalOpen(true)}
            onOpenContactModal={() => setIsContactModalOpen(true)}
          />
        )}

        {activeTab === 'planner' && (
          <MealPlannerView
            activeMealPlan={activeMealPlan}
            allMealPlans={mealPlans}
            userProfile={userProfile}
            foodDatabase={foodDatabase}
            onSaveMealPlan={handleSaveMealPlan}
            onSelectActivePlan={handleSelectActivePlan}
            onCreateMealPlan={handleCreateNewMealPlan}
            onDeleteMealPlan={handleDeleteMealPlan}
            onAddCustomFood={handleAddCustomFood}
            onPrintPlan={() => setActiveTab('recipes')}
          />
        )}

        {activeTab === 'weight' && (
          <WeightTrackerView
            weightLogs={weightLogs}
            userProfile={userProfile}
            onAddWeightLog={handleAddWeightLog}
            onDeleteWeightLog={handleDeleteWeightLog}
          />
        )}

        {activeTab === 'recipes' && (
          <RecipeAndPrintView
            activeMealPlan={activeMealPlan}
            userProfile={userProfile}
            onPrintDocument={handlePrintDocument}
          />
        )}

        {activeTab === 'education' && (
          <EducationAndTipsView
            userProfile={userProfile}
            onOpenContact={() => setIsContactModalOpen(true)}
          />
        )}
      </main>

      {/* Professional Footer (No-Print) */}
      <footer className="no-print bg-white border-t border-slate-200/80 mt-12 py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-800 text-white flex items-center justify-center font-black text-xs">
              AT
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm font-heading">
                {NUTRITIONIST_INFO.name} • {NUTRITIONIST_INFO.title}
              </p>
              <p className="text-[11px] text-slate-400">
                {NUTRITIONIST_INFO.crn} • Especialista em Nutrição Esportiva & Performance
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="text-emerald-700 font-semibold hover:underline flex items-center gap-1"
            >
              <Mail className="w-3.5 h-3.5" />
              {NUTRITIONIST_INFO.email}
            </button>

            <span className="text-slate-300">•</span>

            <button
              onClick={() => setActiveTab('education')}
              className="hover:text-slate-900 font-medium"
            >
              Guias & Boas Práticas
            </button>

            <span className="text-slate-300">•</span>

            <button
              onClick={handleResetData}
              className="text-slate-400 hover:text-slate-600 flex items-center gap-1"
              title="Restaurar dados iniciais de exemplo"
            >
              <RefreshCw className="w-3 h-3" />
              Restaurar Dados Exemplo
            </button>
          </div>

          <div className="text-[11px] text-slate-400 text-center md:text-right">
            © {new Date().getFullYear()} Plataforma de Cardápios & Acompanhamento Fitness.
          </div>
        </div>
      </footer>

      {/* Athlete Profile Edit Modal */}
      <AthleteProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userProfile={userProfile}
        onSaveProfile={handleSaveProfile}
      />

      {/* Nutritionist Contact & Support Modal */}
      <ContactAndSupportModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        userProfile={userProfile}
      />
    </div>
  );
}

export default App;
