import React, { useState } from 'react';
import { 
  User, 
  X, 
  Sparkles, 
  Scale, 
  Activity, 
  Flame, 
  Droplet, 
  ShieldCheck,
  Check
} from 'lucide-react';
import { UserProfile, SportType, NutritionGoal, ActivityLevel, DietPreference } from '../types';
import { 
  calculateBMR, 
  calculateTDEE, 
  calculateTargetCalories, 
  calculateSuggestedMacros, 
  calculateDailyWater 
} from '../utils/nutritionCalculators';

interface AthleteProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
}

export const AthleteProfileModal: React.FC<AthleteProfileModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onSaveProfile
}) => {
  const [profile, setProfile] = useState<UserProfile>(userProfile);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleRecalculateAll = () => {
    const bmr = calculateBMR(profile.currentWeightKg, profile.heightCm, profile.age, profile.sex);
    const tdee = calculateTDEE(bmr, profile.activityLevel);
    const targetCalories = calculateTargetCalories(tdee, profile.goal);
    const macros = calculateSuggestedMacros(profile.currentWeightKg, targetCalories, profile.goal);
    const water = calculateDailyWater(profile.currentWeightKg, profile.activityLevel);

    setProfile({
      ...profile,
      targetCalories,
      targetProteinGrams: macros.proteinGrams,
      targetCarbsGrams: macros.carbsGrams,
      targetFatsGrams: macros.fatsGrams,
      dailyWaterTargetMl: water
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(profile);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <form 
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Perfil do Atleta & Metas Metabólicas
              </h3>
              <p className="text-xs text-slate-500">
                Ajuste suas características biológicas para calibração dos cálculos nutricionais
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs">
          {/* Personal Bio */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              1. Dados Biométricos
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">Nome Completo</label>
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Sexo Biológico</label>
                <select
                  value={profile.sex}
                  onChange={(e) => setProfile({ ...profile, sex: e.target.value as any })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                >
                  <option value="masculino">Masculino</option>
                  <option value="feminino">Feminino</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Idade (anos)</label>
                <input
                  type="number"
                  required
                  min="12"
                  max="100"
                  value={profile.age}
                  onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Altura (cm)</label>
                <input
                  type="number"
                  required
                  min="100"
                  max="230"
                  value={profile.heightCm}
                  onChange={(e) => setProfile({ ...profile, heightCm: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                />
              </div>

              <div>
                <label className="font-bold text-emerald-800 block mb-1">Peso Atual (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={profile.currentWeightKg}
                  onChange={(e) => setProfile({ ...profile, currentWeightKg: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-emerald-300 rounded-lg text-xs font-bold text-emerald-900"
                />
              </div>

              <div>
                <label className="font-bold text-teal-800 block mb-1">Peso Meta (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={profile.targetWeightKg}
                  onChange={(e) => setProfile({ ...profile, targetWeightKg: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-teal-300 rounded-lg text-xs font-bold text-teal-900"
                />
              </div>
            </div>
          </div>

          {/* Sport & Goal */}
          <div className="space-y-3 pt-3 border-t border-slate-100">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              2. Modalidade & Nível de Atividade
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Esporte / Modalidade Principal</label>
                <select
                  value={profile.primarySport}
                  onChange={(e) => setProfile({ ...profile, primarySport: e.target.value as SportType })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                >
                  <option value="Musculação / Hipertrofia">Musculação / Hipertrofia</option>
                  <option value="CrossFit & Funcional">CrossFit & Funcional</option>
                  <option value="Corrida / Atletismo">Corrida / Atletismo</option>
                  <option value="Ciclismo">Ciclismo</option>
                  <option value="Natação">Natação</option>
                  <option value="Artes Marciais / Lutas">Artes Marciais / Lutas</option>
                  <option value="Futebol & Coletivos">Futebol & Coletivos</option>
                  <option value="Triatlo & Endurance">Triatlo & Endurance</option>
                  <option value="Outro">Outro</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Objetivo Nutricional Primário</label>
                <select
                  value={profile.goal}
                  onChange={(e) => setProfile({ ...profile, goal: e.target.value as NutritionGoal })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                >
                  <option value="Emagrecimento & Definição">Emagrecimento & Definição (Déficit Calórico)</option>
                  <option value="Hipertrofia & Ganho de Massa">Hipertrofia & Ganho de Massa (Superávit)</option>
                  <option value="Performance & Resistência">Performance & Resistência</option>
                  <option value="Recomposição Corporal">Recomposição Corporal</option>
                  <option value="Manutenção & Saúde">Manutenção & Saúde</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Frequência e Nível de Atividade</label>
                <select
                  value={profile.activityLevel}
                  onChange={(e) => setProfile({ ...profile, activityLevel: e.target.value as ActivityLevel })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                >
                  <option value="Sedentário (pouco ou nenhum exercício)">Sedentário (pouco exercício)</option>
                  <option value="Leve (1 a 3 dias/semana)">Leve (1 a 3 dias/semana)</option>
                  <option value="Moderado (3 a 5 dias/semana)">Moderado (3 a 5 dias/semana)</option>
                  <option value="Intenso (6 a 7 dias/semana)">Intenso (6 a 7 dias/semana)</option>
                  <option value="Muito Intenso (atletas com 2 treinos/dia)">Muito Intenso (2 treinos/dia)</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Preferência Alimentar</label>
                <select
                  value={profile.dietPreference}
                  onChange={(e) => setProfile({ ...profile, dietPreference: e.target.value as DietPreference })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                >
                  <option value="Onívoro">Onívoro (Come de tudo)</option>
                  <option value="Vegetariano">Vegetariano</option>
                  <option value="Vegano">Vegano</option>
                  <option value="Sem Glúten">Sem Glúten</option>
                  <option value="Sem Lactose">Sem Lactose</option>
                  <option value="Low Carb">Low Carb</option>
                  <option value="Hiperproteica">Hiperproteica</option>
                </select>
              </div>
            </div>
          </div>

          {/* Targets & Auto-Recalculate Button */}
          <div className="space-y-3 pt-3 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                3. Metas de Ingestão Diária
              </h4>
              <button
                type="button"
                onClick={handleRecalculateAll}
                className="px-3 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Recalcular Automaticamente por Fórmulas
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Calorias (kcal)</label>
                <input
                  type="number"
                  required
                  value={profile.targetCalories}
                  onChange={(e) => setProfile({ ...profile, targetCalories: Number(e.target.value) })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-900"
                />
              </div>
              <div>
                <label className="font-bold text-emerald-800 block mb-1">Proteína (g)</label>
                <input
                  type="number"
                  required
                  value={profile.targetProteinGrams}
                  onChange={(e) => setProfile({ ...profile, targetProteinGrams: Number(e.target.value) })}
                  className="w-full px-3 py-1.5 border border-emerald-300 rounded-lg text-xs font-bold text-emerald-900"
                />
              </div>
              <div>
                <label className="font-bold text-blue-800 block mb-1">Carboidratos (g)</label>
                <input
                  type="number"
                  required
                  value={profile.targetCarbsGrams}
                  onChange={(e) => setProfile({ ...profile, targetCarbsGrams: Number(e.target.value) })}
                  className="w-full px-3 py-1.5 border border-blue-300 rounded-lg text-xs font-bold text-blue-900"
                />
              </div>
              <div>
                <label className="font-bold text-amber-800 block mb-1">Gorduras (g)</label>
                <input
                  type="number"
                  required
                  value={profile.targetFatsGrams}
                  onChange={(e) => setProfile({ ...profile, targetFatsGrams: Number(e.target.value) })}
                  className="w-full px-3 py-1.5 border border-amber-300 rounded-lg text-xs font-bold text-amber-900"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="px-6 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center gap-1.5"
          >
            {savedSuccess ? (
              <>
                <Check className="w-4 h-4" />
                Perfil Atualizado!
              </>
            ) : (
              'Salvar Alterações do Perfil'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
