import React, { useState } from 'react';
import { 
  Utensils, 
  TrendingUp, 
  BookOpen, 
  Printer, 
  Lightbulb, 
  User, 
  Mail, 
  Menu, 
  X, 
  ShieldCheck, 
  Plus,
  Flame
} from 'lucide-react';
import { NUTRITIONIST_INFO } from '../data/mockData';
import { UserProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userProfile: UserProfile;
  onOpenProfile: () => void;
  onOpenContact: () => void;
  onOpenNewMealPlan: () => void;
  onPrintActivePlan: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userProfile,
  onOpenProfile,
  onOpenContact,
  onOpenNewMealPlan,
  onPrintActivePlan
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Painel Geral', icon: Flame },
    { id: 'meal-planner', label: 'Cardápios & Metas', icon: Utensils },
    { id: 'weight-tracker', label: 'Evolução de Peso', icon: TrendingUp },
    { id: 'recipes-print', label: 'Receitas & Impressão', icon: BookOpen },
    { id: 'education-tips', label: 'Dicas & Nutrição', icon: Lightbulb },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 no-print transition-all">
      {/* Top Professional Bar */}
      <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-teal-900 text-slate-100 text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <ShieldCheck className="w-3 h-3 mr-1" />
              Nutrição Baseada em Evidências
            </span>
            <span className="hidden sm:inline text-slate-300 font-medium">
              Responsável Técnica: <strong className="text-white">{NUTRITIONIST_INFO.name}</strong> ({NUTRITIONIST_INFO.crn.split('/')[0].trim()})
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={onOpenContact}
              className="inline-flex items-center hover:text-emerald-300 transition-colors text-slate-300 group"
              title="Fale com a Nutricionista Andréia Teixeira"
            >
              <Mail className="w-3.5 h-3.5 mr-1 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span className="underline underline-offset-2">{NUTRITIONIST_INFO.email}</span>
            </button>
            <button
              onClick={onOpenContact}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-2 py-0.5 rounded text-[11px] font-medium transition-colors"
            >
              Consultoria Online
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 ring-2 ring-emerald-500/20">
              <Utensils className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg tracking-tight text-slate-900 font-heading">
                  {NUTRITIONIST_INFO.name}
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                  Nutri Esportiva
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">
                Gestão de Cardápios & Performance Atlética
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <Icon className={`w-4 h-4 mr-1.5 ${isActive ? 'text-emerald-700' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center space-x-2.5">
            <button
              onClick={onPrintActivePlan}
              className="inline-flex items-center px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 rounded-lg shadow-2xs transition-colors"
              title="Imprimir Cardápio e Orientações"
            >
              <Printer className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
              Imprimir
            </button>

            <button
              onClick={onOpenNewMealPlan}
              className="inline-flex items-center px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-lg shadow-xs transition-all"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Novo Cardápio
            </button>

            <button
              onClick={onOpenProfile}
              className="flex items-center space-x-2 pl-2 pr-3 py-1.5 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors border border-slate-200"
              title="Configurações do Perfil do Atleta"
            >
              <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center text-xs font-bold">
                {userProfile.name.charAt(0)}
              </div>
              <div className="text-left hidden md:block">
                <p className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[90px]">
                  {userProfile.name.split(' ')[0]}
                </p>
                <p className="text-[10px] text-slate-500 font-medium">
                  {userProfile.currentWeightKg} kg
                </p>
              </div>
            </button>
          </div>

          {/* Mobile menu hamburger */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenProfile}
              className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center text-xs font-bold"
            >
              {userProfile.name.charAt(0)}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-5 space-y-1 shadow-lg animate-in slide-in-from-top-2 duration-150">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-semibold text-left transition-colors ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 mr-2.5 ${isActive ? 'text-emerald-700' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}

          <div className="pt-3 border-t border-slate-150 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={() => { onPrintActivePlan(); setMobileMenuOpen(false); }}
                className="flex-1 inline-flex items-center justify-center px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
              >
                <Printer className="w-3.5 h-3.5 mr-1 text-slate-600" />
                Imprimir Cardápio
              </button>
              <button
                onClick={() => { onOpenNewMealPlan(); setMobileMenuOpen(false); }}
                className="flex-1 inline-flex items-center justify-center px-3 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg"
              >
                <Plus className="w-3.5 h-3.5 mr-1" />
                Novo Cardápio
              </button>
            </div>

            <button
              onClick={() => { onOpenProfile(); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center px-3 py-2 text-xs font-semibold text-slate-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg"
            >
              <User className="w-3.5 h-3.5 mr-1.5 text-emerald-700" />
              Editar Perfil do Atleta ({userProfile.name})
            </button>

            <button
              onClick={() => { onOpenContact(); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center px-3 py-2 text-xs font-medium text-slate-600 hover:text-emerald-800"
            >
              <Mail className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
              Contato Nutricionista: {NUTRITIONIST_INFO.email}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
