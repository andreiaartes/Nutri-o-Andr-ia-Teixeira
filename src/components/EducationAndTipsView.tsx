import React, { useState } from 'react';
import { 
  Lightbulb, 
  Droplet, 
  Dumbbell, 
  Scale, 
  ArrowRight, 
  BookOpen, 
  CheckCircle, 
  Sparkles, 
  Flame, 
  Clock, 
  Calendar, 
  Award,
  Zap,
  HelpCircle,
  Calculator
} from 'lucide-react';
import { ArticleTip, UserProfile, SportType, NutritionGoal } from '../types';
import { ARTICLES_DATA, NUTRITIONIST_INFO } from '../data/mockData';

interface EducationAndTipsViewProps {
  userProfile: UserProfile;
  onOpenContact: () => void;
}

export const EducationAndTipsView: React.FC<EducationAndTipsViewProps> = ({
  userProfile,
  onOpenContact
}) => {
  const [activeTab, setActiveTab] = useState<'articles' | 'calculators' | 'substitutions'>('articles');
  const [selectedArticle, setSelectedArticle] = useState<ArticleTip | null>(ARTICLES_DATA[0]);

  // Calculator 1: Hydration Calculator State
  const [calcWeight, setCalcWeight] = useState<number>(userProfile.currentWeightKg || 80);
  const [calcDurationMin, setCalcDurationMin] = useState<number>(60);
  const [calcIntensity, setCalcIntensity] = useState<'moderada' | 'intensa' | 'calor_extremo'>('intensa');

  // Calculator 2: Protein Calculator State
  const [proteinCalcWeight, setProteinCalcWeight] = useState<number>(userProfile.currentWeightKg || 80);
  const [proteinCalcSport, setProteinCalcSport] = useState<SportType>(userProfile.primarySport || 'Musculação / Hipertrofia');
  const [proteinCalcGoal, setProteinCalcGoal] = useState<NutritionGoal>(userProfile.goal || 'Emagrecimento & Definição');

  // Substitutions Category Filter
  const [subCategory, setSubCategory] = useState<'proteinas' | 'carbos' | 'gorduras'>('proteinas');

  // Hydration Calculation Formula
  const baseWaterMl = Math.round(calcWeight * 35);
  let workoutExtraWaterMl = 500;
  if (calcIntensity === 'moderada') workoutExtraWaterMl = Math.round((calcDurationMin / 60) * 500);
  if (calcIntensity === 'intensa') workoutExtraWaterMl = Math.round((calcDurationMin / 60) * 800);
  if (calcIntensity === 'calor_extremo') workoutExtraWaterMl = Math.round((calcDurationMin / 60) * 1100);
  const totalWaterRecommendedMl = baseWaterMl + workoutExtraWaterMl;

  // Protein Calculation Formula
  let proteinRatio = 2.0;
  if (proteinCalcGoal === 'Emagrecimento & Definição') {
    proteinRatio = 2.2;
  } else if (proteinCalcGoal === 'Hipertrofia & Ganho de Massa') {
    proteinRatio = 2.0;
  } else if (proteinCalcGoal === 'Performance & Resistência') {
    proteinRatio = 1.8;
  } else if (proteinCalcGoal === 'Recomposição Corporal') {
    proteinRatio = 2.3;
  }
  const totalProteinRequiredG = Math.round(proteinCalcWeight * proteinRatio);
  const perMealProtein4x = Math.round(totalProteinRequiredG / 4);

  return (
    <div className="space-y-6 pb-16">
      {/* Top Section */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">
              EDUCAÇÃO NUTRICIONAL & CIÊNCIA
            </span>
            <span className="text-xs text-slate-400">• Curadoria Andréia Teixeira</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading mt-1">
            Dicas, Guias & Boas Práticas Nutricionais
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Conhecimento científico prático para você entender seu metabolismo e atingir resultados sustentáveis.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl text-xs font-bold text-slate-600 self-start md:self-auto">
          <button
            onClick={() => setActiveTab('articles')}
            className={`px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'articles'
                ? 'bg-white text-emerald-900 shadow-xs'
                : 'hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 inline mr-1.5" />
            Guias & Artigos
          </button>
          <button
            onClick={() => setActiveTab('calculators')}
            className={`px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'calculators'
                ? 'bg-white text-emerald-900 shadow-xs'
                : 'hover:text-slate-900'
            }`}
          >
            <Calculator className="w-3.5 h-3.5 inline mr-1.5" />
            Calculadoras Esportivas
          </button>
          <button
            onClick={() => setActiveTab('substitutions')}
            className={`px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'substitutions'
                ? 'bg-white text-emerald-900 shadow-xs'
                : 'hover:text-slate-900'
            }`}
          >
            <Scale className="w-3.5 h-3.5 inline mr-1.5" />
            Tabela de Substituições
          </button>
        </div>
      </div>

      {/* Tab 1: Articles & Evidence-Based Guides */}
      {activeTab === 'articles' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Article List Sidebar */}
          <div className="space-y-3 lg:col-span-1">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider px-1">
              Temas em Destaque
            </h3>

            {ARTICLES_DATA.map((article) => {
              const isSelected = selectedArticle?.id === article.id;
              return (
                <div
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className={`p-4 rounded-2xl cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-emerald-900 text-white border-emerald-950 shadow-md ring-2 ring-emerald-500/30'
                      : 'bg-white text-slate-900 hover:bg-slate-50 border-slate-200/80 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isSelected ? 'bg-emerald-700 text-emerald-100' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {article.category}
                    </span>
                    <span className={`text-[11px] ${isSelected ? 'text-emerald-200' : 'text-slate-400'}`}>
                      {article.readingTimeMinutes} min de leitura
                    </span>
                  </div>

                  <h4 className={`text-sm font-bold font-heading leading-snug ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {article.title}
                  </h4>

                  <p className={`text-xs mt-1 line-clamp-2 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {article.summary}
                  </p>
                </div>
              );
            })}

            {/* Nutritionist Support Callout */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200/80 space-y-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-emerald-700" />
                <h4 className="text-xs font-bold text-emerald-950 uppercase">
                  Dúvidas Nutricionais?
                </h4>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Tire suas dúvidas diretamente com a nutricionista responsável pelo plano.
              </p>
              <button
                onClick={onOpenContact}
                className="w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
              >
                Entrar em Contato com Andréia
              </button>
            </div>
          </div>

          {/* Selected Article Full View */}
          {selectedArticle && (
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
              <div className="space-y-3 pb-6 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                    {selectedArticle.category}
                  </span>
                  <span className="text-xs text-slate-400">• {selectedArticle.readingTimeMinutes} minutos de leitura</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading leading-tight">
                  {selectedArticle.title}
                </h2>

                <div className="flex items-center space-x-3 text-xs text-slate-500">
                  <span>Autora: <strong className="text-slate-800">{selectedArticle.author}</strong></span>
                  <span>•</span>
                  <span>Publicado em {selectedArticle.publishDate}</span>
                </div>
              </div>

              {/* Key Takeaways Box */}
              <div className="p-4 rounded-xl bg-emerald-50/90 border border-emerald-200 space-y-2">
                <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wide flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-700" />
                  Principais Conclusões & Pontos Práticos:
                </h4>
                <ul className="space-y-1.5 text-xs text-emerald-900 pl-1">
                  {selectedArticle.keyTakeaways.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Body Content */}
              <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line space-y-4">
                {selectedArticle.content}
              </div>

              {/* Footer Stamp */}
              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
                <span>Material educativo de apoio ao atleta por {NUTRITIONIST_INFO.name} ({NUTRITIONIST_INFO.crn})</span>
                <button
                  onClick={onOpenContact}
                  className="font-bold text-emerald-700 hover:text-emerald-900 underline"
                >
                  Solicitar Orientação Individualizada
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Interactive Calculators */}
      {activeTab === 'calculators' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Calculator 1: Hydration */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-100">
              <div className="p-2 rounded-xl bg-cyan-100 text-cyan-800">
                <Droplet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  Calculadora de Hidratação para Atletas
                </h3>
                <p className="text-xs text-slate-500">Cálculo de volume hídrico basal + reposição de suor</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Seu Peso Corporal (kg)</label>
                <input
                  type="number"
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(Number(e.target.value) || 1)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-900 focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Duração Média do Treino (minutos)</label>
                <input
                  type="number"
                  step="10"
                  value={calcDurationMin}
                  onChange={(e) => setCalcDurationMin(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-900 focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Intensidade & Clima</label>
                <select
                  value={calcIntensity}
                  onChange={(e) => setCalcIntensity(e.target.value as any)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                >
                  <option value="moderada">Treino Moderado / Ambiente Climatizado</option>
                  <option value="intensa">Treino Intenso / Musculação Pesada / CrossFit</option>
                  <option value="calor_extremo">Treino em Calor Aberto / Corrida / Alto Suor</option>
                </select>
              </div>
            </div>

            {/* Results Box */}
            <div className="p-4 rounded-xl bg-cyan-50 border border-cyan-200 space-y-2">
              <span className="text-[11px] font-bold text-cyan-900 uppercase">Ingestão Recomendada:</span>
              <div className="text-3xl font-black text-cyan-950 font-heading">
                {totalWaterRecommendedMl} ml <span className="text-xs font-normal text-cyan-800">({(totalWaterRecommendedMl / 1000).toFixed(2)} Litros/dia)</span>
              </div>
              <div className="text-xs text-cyan-900 space-y-1 pt-1 border-t border-cyan-200/60">
                <p>• <strong>{baseWaterMl} ml</strong> para necessidades basais corporais.</p>
                <p>• <strong>{workoutExtraWaterMl} ml</strong> adicionais durante e logo após a sessão de exercícios.</p>
              </div>
            </div>
          </div>

          {/* Calculator 2: Protein Needs */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-100">
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
                <Dumbbell className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  Calculadora de Necessidade Proteica
                </h3>
                <p className="text-xs text-slate-500">Estimativa baseada em ISSN e ACSM para rendimento</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Seu Peso Corporal (kg)</label>
                <input
                  type="number"
                  value={proteinCalcWeight}
                  onChange={(e) => setProteinCalcWeight(Number(e.target.value) || 1)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Objetivo Nutricional</label>
                <select
                  value={proteinCalcGoal}
                  onChange={(e) => setProteinCalcGoal(e.target.value as any)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                >
                  <option value="Emagrecimento & Definição">Emagrecimento & Definição (Alta Proteína: 2.2 g/kg)</option>
                  <option value="Hipertrofia & Ganho de Massa">Hipertrofia & Ganho de Massa (2.0 g/kg)</option>
                  <option value="Performance & Resistência">Performance & Resistência (1.8 g/kg)</option>
                  <option value="Recomposição Corporal">Recomposição Corporal (2.3 g/kg)</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Modalidade Principal</label>
                <select
                  value={proteinCalcSport}
                  onChange={(e) => setProteinCalcSport(e.target.value as any)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                >
                  <option value="Musculação / Hipertrofia">Musculação / Hipertrofia</option>
                  <option value="CrossFit & Funcional">CrossFit & Funcional</option>
                  <option value="Corrida / Atletismo">Corrida / Atletismo</option>
                  <option value="Ciclismo">Ciclismo</option>
                  <option value="Artes Marciais / Lutas">Artes Marciais</option>
                </select>
              </div>
            </div>

            {/* Results Box */}
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
              <span className="text-[11px] font-bold text-emerald-900 uppercase">Proteína Diária Recomendada:</span>
              <div className="text-3xl font-black text-emerald-950 font-heading">
                {totalProteinRequiredG}g <span className="text-xs font-normal text-emerald-800">({proteinRatio} g/kg de peso)</span>
              </div>
              <div className="text-xs text-emerald-900 space-y-1 pt-1 border-t border-emerald-200/60">
                <p>• Sugestão de fracionamento: <strong>~{perMealProtein4x}g de proteína por refeição</strong> em 4 refeições diárias.</p>
                <p>• Dica: Combine fontes magras como peito de frango, tilápia, ovos, whey e queijo cottage.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Interactive Food Substitution Table */}
      {activeTab === 'substitutions' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Tabela de Equivalências e Substituições Práticas
              </h3>
              <p className="text-xs text-slate-500">
                Como trocar alimentos sem errar as calorias ou desbalancear os macronutrientes prescritos
              </p>
            </div>

            <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setSubCategory('proteinas')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  subCategory === 'proteinas' ? 'bg-emerald-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Proteínas (~30g P)
              </button>
              <button
                onClick={() => setSubCategory('carbos')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  subCategory === 'carbos' ? 'bg-blue-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Carboidratos (~25-30g C)
              </button>
              <button
                onClick={() => setSubCategory('gorduras')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  subCategory === 'gorduras' ? 'bg-amber-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Gorduras Boas (~10g G)
              </button>
            </div>
          </div>

          {/* Equivalents Cards Grid */}
          {subCategory === 'proteinas' && (
            <div className="space-y-4">
              <div className="p-3 bg-emerald-50 rounded-xl text-xs text-emerald-900 font-medium">
                💡 <strong>Base de Equivalência:</strong> Todos os itens abaixo fornecem aproximadamente <strong>28g a 32g de proteína de alto valor biológico</strong> e ~140-180 kcal.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🍗 100g de Peito de Frango</span>
                  <p className="text-slate-500 mt-1">Grelhado / Desfiado (peso pronto)</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🥩 110g de Patinho Moído</span>
                  <p className="text-slate-500 mt-1">Grelhado / Cozido sem óleo</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🐟 125g de Tilápia / Saint Peter</span>
                  <p className="text-slate-500 mt-1">Grelhada / Assada com ervas</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🥤 30g de Whey Protein</span>
                  <p className="text-slate-500 mt-1">1 dosador cheiro de WPC ou WPI</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🥚 4 Ovos (2 inteiros + 2 claras)</span>
                  <p className="text-slate-500 mt-1">Cozidos ou mexidos em frigideira</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🥫 1 lata (120g) de Atum Sólido</span>
                  <p className="text-slate-500 mt-1">Drenado em água natural</p>
                </div>
              </div>
            </div>
          )}

          {subCategory === 'carbos' && (
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 rounded-xl text-xs text-blue-900 font-medium">
                💡 <strong>Base de Equivalência:</strong> Todos os itens abaixo fornecem aproximadamente <strong>25g a 30g de carboidratos</strong> e ~120-140 kcal.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🍚 100g de Arroz Branco/Integral</span>
                  <p className="text-slate-500 mt-1">Cozido (~4 colheres de sopa rasas)</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🍠 130g de Batata Doce</span>
                  <p className="text-slate-500 mt-1">Cozida ou assada</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🥔 160g de Batata Inglesa</span>
                  <p className="text-slate-500 mt-1">Cozida (maior volume e saciedade)</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🥣 35g de Aveia em Flocos</span>
                  <p className="text-slate-500 mt-1">2 colheres e meia de sopa</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🍞 2 fatias de Pão 100% Integral</span>
                  <p className="text-slate-500 mt-1">Aproximadamente 50g</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🍌 1 Banana Grande (120g)</span>
                  <p className="text-slate-500 mt-1">Ou 2 fatias médias de mamão</p>
                </div>
              </div>
            </div>
          )}

          {subCategory === 'gorduras' && (
            <div className="space-y-4">
              <div className="p-3 bg-amber-50 rounded-xl text-xs text-amber-900 font-medium">
                💡 <strong>Base de Equivalência:</strong> Todos os itens abaixo fornecem aproximadamente <strong>9g a 11g de gorduras saudáveis</strong> e ~90-100 kcal.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🫒 10ml de Azeite Extravirgem</span>
                  <p className="text-slate-500 mt-1">1 colher de sopa rasa</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🥜 18g de Pasta de Amendoim</span>
                  <p className="text-slate-500 mt-1">1 colher de sopa cheia (100% integral)</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🥑 70g de Abacate Fresco</span>
                  <p className="text-slate-500 mt-1">Aproximadamente 2 colheres de sopa cheias</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🌰 3 Castanhas-do-Pará</span>
                  <p className="text-slate-500 mt-1">Aporte de selênio e lipídios nobres</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🌱 20g de Sementes de Chia / Linhaça</span>
                  <p className="text-slate-500 mt-1">Rico em Ômega-3 e fibras solúveis</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block text-sm">🥥 10g de Óleo de Coco / Manteiga Ghee</span>
                  <p className="text-slate-500 mt-1">1 colher de sobremesa rasa</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
