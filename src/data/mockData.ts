import { UserProfile, FoodItem, MealPlan, WeightLogEntry, Recipe, ArticleTip, NutritionistContactInfo } from '../types';

export const NUTRITIONIST_INFO: NutritionistContactInfo = {
  name: 'Andréia Teixeira',
  title: 'Nutricionista Esportiva & Clínica Funcional',
  crn: 'CRN-3 48.920 / Especialista em Performance Esportiva',
  email: 'andreiaartes2024@gmail.com',
  whatsapp: '+55 (11) 98765-4321',
  instagram: '@andreiateixeira.nutri',
  specialties: [
    'Nutrição para Hipertrofia & Definição',
    'Emagrecimento com Preservação de Massa Magra',
    'Endurance e Esportes de Alto Rendimento (CrossFit, Corrida, Ciclismo)',
    'Suplementação Esportiva Avançada',
    'Reeducação Alimentar e Saúde Metabólica'
  ],
  bio: 'Nutricionista apaixonada por transformar a performance e a saúde de praticantes de atividade física através de estratégias nutricionais personalizadas, flexíveis e baseadas em ciência comprovada.',
  location: 'Atendimento Online (Brasil e Exterior) & Consultório Presencial'
};

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Gabriel Martins',
  age: 29,
  sex: 'masculino',
  heightCm: 178,
  currentWeightKg: 81.5,
  targetWeightKg: 76.0,
  initialWeightKg: 87.0,
  activityLevel: 'Intenso (6 a 7 dias/semana)',
  primarySport: 'Musculação / Hipertrofia',
  goal: 'Emagrecimento & Definição',
  dietPreference: 'Onívoro',
  dailyWaterTargetMl: 3300,
  targetCalories: 2150,
  targetProteinGrams: 175,
  targetCarbsGrams: 210,
  targetFatsGrams: 60,
  notes: 'Treinos matinais de musculação e 3 sessões semanais de cardio pós-treino (corrida/esteira). Foco em preservar massa magra e reduzir gordura visceral.'
};

export const DEFAULT_FOOD_DATABASE: FoodItem[] = [
  // Proteínas
  { id: 'f-1', name: 'Peito de Frango Grelhado', category: 'Proteínas', servingGrams: 100, servingUnit: '100g', calories: 159, protein: 32, carbs: 0, fats: 2.5, fiber: 0 },
  { id: 'f-2', name: 'Patinho Moído / Grelhado', category: 'Proteínas', servingGrams: 100, servingUnit: '100g', calories: 185, protein: 29, carbs: 0, fats: 7.2, fiber: 0 },
  { id: 'f-3', name: 'Filé de Tilápia / Saint Peter', category: 'Proteínas', servingGrams: 100, servingUnit: '100g', calories: 128, protein: 26, carbs: 0, fats: 2.6, fiber: 0 },
  { id: 'f-4', name: 'Filé de Salmão Fresco', category: 'Proteínas', servingGrams: 100, servingUnit: '100g', calories: 208, protein: 22, carbs: 0, fats: 13, fiber: 0 },
  { id: 'f-5', name: 'Ovo Inteiro Cozido / Mexido', category: 'Laticínios & Ovos', servingGrams: 50, servingUnit: '1 unidade grande (50g)', calories: 72, protein: 6.3, carbs: 0.5, fats: 5.0, fiber: 0 },
  { id: 'f-6', name: 'Clara de Ovo Cozida / Pasteutizada', category: 'Laticínios & Ovos', servingGrams: 100, servingUnit: '100ml / 3 claras', calories: 52, protein: 11, carbs: 0.7, fats: 0.2, fiber: 0 },
  { id: 'f-7', name: 'Whey Protein Concentrado 80%', category: 'Suplementos', servingGrams: 30, servingUnit: '1 dosador (30g)', calories: 120, protein: 24, carbs: 2.2, fats: 1.8, fiber: 0 },
  { id: 'f-8', name: 'Whey Protein Isolado (WPI)', category: 'Suplementos', servingGrams: 30, servingUnit: '1 dosador (30g)', calories: 112, protein: 27, carbs: 0.8, fats: 0.4, fiber: 0 },
  { id: 'f-9', name: 'Creatina Monohidratada 100% Pura', category: 'Suplementos', servingGrams: 5, servingUnit: '1 dosador (5g)', calories: 0, protein: 0, carbs: 0, fats: 0, fiber: 0 },
  { id: 'f-10', name: 'Queijo Cottage Zero / Baixo Teor', category: 'Laticínios & Ovos', servingGrams: 100, servingUnit: '100g (3 colheres sopa)', calories: 78, protein: 13.5, carbs: 3.0, fats: 1.2, fiber: 0 },
  { id: 'f-11', name: 'Iogurte Natural Desnatado / Grego Light', category: 'Laticínios & Ovos', servingGrams: 150, servingUnit: '1 pote (150g)', calories: 85, protein: 10, carbs: 8.5, fats: 0.5, fiber: 0 },
  { id: 'f-12', name: 'Atum Sólido em Água', category: 'Proteínas', servingGrams: 100, servingUnit: '1 lata drenada (100g)', calories: 116, protein: 26, carbs: 0, fats: 0.8, fiber: 0 },
  { id: 'f-13', name: 'Tofu Firme Orgânico', category: 'Proteínas', servingGrams: 100, servingUnit: '100g', calories: 83, protein: 10, carbs: 2.1, fats: 4.8, fiber: 1.2 },

  // Carboidratos
  { id: 'f-14', name: 'Arroz Branco Cozido', category: 'Carboidratos', servingGrams: 100, servingUnit: '100g (4 colheres sopa)', calories: 128, protein: 2.5, carbs: 28, fats: 0.3, fiber: 0.4 },
  { id: 'f-15', name: 'Arroz Integral Cozido', category: 'Carboidratos', servingGrams: 100, servingUnit: '100g', calories: 124, protein: 2.6, carbs: 26, fats: 1.0, fiber: 2.7 },
  { id: 'f-16', name: 'Batata Doce Cozida / Assada', category: 'Carboidratos', servingGrams: 100, servingUnit: '100g', calories: 86, protein: 1.6, carbs: 20, fats: 0.1, fiber: 3.0 },
  { id: 'f-17', name: 'Batata Inglesa Cozida', category: 'Carboidratos', servingGrams: 100, servingUnit: '100g', calories: 77, protein: 2.0, carbs: 17, fats: 0.1, fiber: 1.8 },
  { id: 'f-18', name: 'Mandioca / Aipim Cozido', category: 'Carboidratos', servingGrams: 100, servingUnit: '100g', calories: 159, protein: 1.4, carbs: 38, fats: 0.3, fiber: 1.8 },
  { id: 'f-19', name: 'Aveia em Flocos Finos / Grossos', category: 'Carboidratos', servingGrams: 30, servingUnit: '2 colheres de sopa (30g)', calories: 118, protein: 4.3, carbs: 20, fats: 2.4, fiber: 3.1 },
  { id: 'f-20', name: 'Feijão Carioca Cozido (grão + caldo)', category: 'Carboidratos', servingGrams: 100, servingUnit: '1 concha média (100g)', calories: 76, protein: 4.8, carbs: 13.6, fats: 0.5, fiber: 5.4 },
  { id: 'f-21', name: 'Pão Integral 100%', category: 'Carboidratos', servingGrams: 50, servingUnit: '2 fatias (50g)', calories: 120, protein: 6.0, carbs: 22, fats: 1.5, fiber: 4.0 },
  { id: 'f-22', name: 'Tapioca (Goma Pronta)', category: 'Carboidratos', servingGrams: 50, servingUnit: '3 colheres sopa (50g)', calories: 120, protein: 0.1, carbs: 30, fats: 0, fiber: 0.5 },
  { id: 'f-23', name: 'Macarrão de Sêmola Cozido', category: 'Carboidratos', servingGrams: 100, servingUnit: '100g', calories: 158, protein: 5.8, carbs: 31, fats: 0.9, fiber: 1.8 },
  { id: 'f-24', name: 'Cuscuz Nordestino Cozido', category: 'Carboidratos', servingGrams: 100, servingUnit: '100g', calories: 112, protein: 2.4, carbs: 24, fats: 0.6, fiber: 1.9 },

  // Frutas
  { id: 'f-25', name: 'Banana Prata / Nanica', category: 'Frutas', servingGrams: 100, servingUnit: '1 unidade média (100g)', calories: 89, protein: 1.1, carbs: 23, fats: 0.3, fiber: 2.6 },
  { id: 'f-26', name: 'Maçã Fuji / Gala', category: 'Frutas', servingGrams: 130, servingUnit: '1 unidade média (130g)', calories: 70, protein: 0.4, carbs: 18, fats: 0.2, fiber: 3.1 },
  { id: 'f-27', name: 'Morangos Frescos', category: 'Frutas', servingGrams: 150, servingUnit: '1 xícara cheia (150g)', calories: 48, protein: 1.0, carbs: 11, fats: 0.4, fiber: 3.0 },
  { id: 'f-28', name: 'Mamão Papaia', category: 'Frutas', servingGrams: 150, servingUnit: '1/2 unidade (150g)', calories: 65, protein: 0.8, carbs: 16, fats: 0.2, fiber: 2.7 },
  { id: 'f-29', name: 'Abacaxi Pérola Fatiado', category: 'Frutas', servingGrams: 100, servingUnit: '1 fatia grossa (100g)', calories: 50, protein: 0.5, carbs: 13, fats: 0.1, fiber: 1.4 },
  { id: 'f-30', name: 'Uva Roxa / Verde', category: 'Frutas', servingGrams: 100, servingUnit: '1 cacho pequeno (100g)', calories: 69, protein: 0.7, carbs: 18, fats: 0.2, fiber: 1.0 },

  // Gorduras Boas
  { id: 'f-31', name: 'Azeite de Oliva Extravirgem', category: 'Gorduras Boas', servingGrams: 10, servingUnit: '1 colher de sopa rasa (10ml)', calories: 88, protein: 0, carbs: 0, fats: 10, fiber: 0 },
  { id: 'f-32', name: 'Pasta de Amendoim Integral 100%', category: 'Gorduras Boas', servingGrams: 20, servingUnit: '1 colher de sopa cheia (20g)', calories: 120, protein: 5.4, carbs: 3.2, fats: 10, fiber: 1.6 },
  { id: 'f-33', name: 'Abacate Fresco', category: 'Gorduras Boas', servingGrams: 100, servingUnit: '100g (1/4 de abacate)', calories: 160, protein: 2.0, carbs: 8.5, fats: 15, fiber: 6.7 },
  { id: 'f-34', name: 'Castanha-do-Pará', category: 'Gorduras Boas', servingGrams: 15, servingUnit: '3 unidades (15g)', calories: 98, protein: 2.1, carbs: 1.8, fats: 10, fiber: 1.1 },
  { id: 'f-35', name: 'Sementes de Chia', category: 'Gorduras Boas', servingGrams: 15, servingUnit: '1 colher de sopa (15g)', calories: 73, protein: 2.5, carbs: 6.3, fats: 4.6, fiber: 5.1 },
  { id: 'f-36', name: 'Amêndoas Torradas sem Sal', category: 'Gorduras Boas', servingGrams: 20, servingUnit: '1 punhado pequeno (20g)', calories: 116, protein: 4.2, carbs: 4.3, fats: 10, fiber: 2.5 },

  // Vegetais & Saladas
  { id: 'f-37', name: 'Brócolis Cozido no Vapor', category: 'Vegetais & Saladas', servingGrams: 100, servingUnit: '1 xícara cheia (100g)', calories: 35, protein: 2.8, carbs: 7.2, fats: 0.4, fiber: 3.3 },
  { id: 'f-38', name: 'Espinafre Refogado', category: 'Vegetais & Saladas', servingGrams: 100, servingUnit: '100g', calories: 23, protein: 3.0, carbs: 3.8, fats: 0.3, fiber: 2.4 },
  { id: 'f-39', name: 'Abobrinha Italiana Grelhada', category: 'Vegetais & Saladas', servingGrams: 100, servingUnit: '100g', calories: 17, protein: 1.2, carbs: 3.1, fats: 0.2, fiber: 1.1 },
  { id: 'f-40', name: 'Cenoura Crua Ralada', category: 'Vegetais & Saladas', servingGrams: 100, servingUnit: '1 xícara ralada (100g)', calories: 41, protein: 0.9, carbs: 9.6, fats: 0.2, fiber: 2.8 },
  { id: 'f-41', name: 'Mix de Folhas Verdes (Alface, Rúcula, Agrião)', category: 'Vegetais & Saladas', servingGrams: 80, servingUnit: '1 prato raso cheio (80g)', calories: 14, protein: 1.2, carbs: 2.4, fats: 0.2, fiber: 1.6 },
  { id: 'f-42', name: 'Tomate Italiano em Rodelas', category: 'Vegetais & Saladas', servingGrams: 100, servingUnit: '1 unidade média (100g)', calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2, fiber: 1.2 },

  // Bebidas e Outros
  { id: 'f-43', name: 'Café Preto sem Açúcar', category: 'Bebidas', servingGrams: 150, servingUnit: '1 xícara (150ml)', calories: 2, protein: 0.2, carbs: 0, fats: 0, fiber: 0 },
  { id: 'f-44', name: 'Chá Verde Infusão', category: 'Bebidas', servingGrams: 200, servingUnit: '1 xícara (200ml)', calories: 1, protein: 0, carbs: 0.2, fats: 0, fiber: 0 },
  { id: 'f-45', name: 'Água de Coco Integral', category: 'Bebidas', servingGrams: 200, servingUnit: '1 copo (200ml)', calories: 38, protein: 0.5, carbs: 9.0, fats: 0.2, fiber: 1.0 }
];

export const INITIAL_MEAL_PLANS: MealPlan[] = [
  {
    id: 'mp-1',
    title: 'Cardápio de Definição & Preservação Muscular (Andréia Teixeira)',
    description: 'Protocolo de déficit calórico controlado com alta densidade proteica para perda de gordura e máxima preservação de massa magra em praticantes de musculação e crossfit.',
    goal: 'Emagrecimento & Definição',
    sport: 'Musculação / Hipertrofia',
    targetCalories: 2150,
    targetProteinGrams: 175,
    targetCarbsGrams: 210,
    targetFatsGrams: 60,
    isActive: true,
    createdAt: '2026-08-01',
    updatedAt: '2026-08-20',
    notes: 'Manter hidratação mínima de 3,3L de água ao dia. Tomar creatina diariamente mesmo nos dias de descanso.',
    meals: [
      {
        id: 'm-1',
        name: 'Café da Manhã Energético',
        suggestedTime: '07:30',
        type: 'cafe_manha',
        notes: 'Omelete proteica com aveia e frutas para digestão equilibrada.',
        items: [
          { id: 'mi-1', foodId: 'f-5', foodName: 'Ovo Inteiro Cozido / Mexido', portionGrams: 100, portionUnit: '2 unidades (100g)', calories: 144, protein: 12.6, carbs: 1.0, fats: 10.0 },
          { id: 'mi-2', foodId: 'f-6', foodName: 'Clara de Ovo Cozida / Pasteutizada', portionGrams: 100, portionUnit: '100ml / 3 claras', calories: 52, protein: 11.0, carbs: 0.7, fats: 0.2 },
          { id: 'mi-3', foodId: 'f-19', foodName: 'Aveia em Flocos Finos / Grossos', portionGrams: 40, portionUnit: '40g', calories: 157, protein: 5.7, carbs: 26.7, fats: 3.2 },
          { id: 'mi-4', foodId: 'f-25', foodName: 'Banana Prata / Nanica', portionGrams: 100, portionUnit: '1 unidade (100g)', calories: 89, protein: 1.1, carbs: 23.0, fats: 0.3 },
          { id: 'mi-5', foodId: 'f-43', foodName: 'Café Preto sem Açúcar', portionGrams: 150, portionUnit: '1 xícara (150ml)', calories: 2, protein: 0.2, carbs: 0, fats: 0 }
        ]
      },
      {
        id: 'm-2',
        name: 'Almoço Anabólico & Rico em Fibras',
        suggestedTime: '12:30',
        type: 'almoco',
        notes: 'Prato colorido com vegetais à vontade. Temperar a salada com azeite extravirgem medido.',
        items: [
          { id: 'mi-6', foodId: 'f-1', foodName: 'Peito de Frango Grelhado', portionGrams: 160, portionUnit: '160g', calories: 254, protein: 51.2, carbs: 0, fats: 4.0 },
          { id: 'mi-7', foodId: 'f-14', foodName: 'Arroz Branco Cozido', portionGrams: 150, portionUnit: '150g (6 colheres sopa)', calories: 192, protein: 3.8, carbs: 42.0, fats: 0.5 },
          { id: 'mi-8', foodId: 'f-20', foodName: 'Feijão Carioca Cozido', portionGrams: 100, portionUnit: '1 concha média (100g)', calories: 76, protein: 4.8, carbs: 13.6, fats: 0.5 },
          { id: 'mi-9', foodId: 'f-37', foodName: 'Brócolis Cozido no Vapor', portionGrams: 120, portionUnit: '120g', calories: 42, protein: 3.4, carbs: 8.6, fats: 0.5 },
          { id: 'mi-10', foodId: 'f-41', foodName: 'Mix de Folhas Verdes', portionGrams: 100, portionUnit: '1 prato raso cheio', calories: 18, protein: 1.5, carbs: 3.0, fats: 0.2 },
          { id: 'mi-11', foodId: 'f-31', foodName: 'Azeite de Oliva Extravirgem', portionGrams: 10, portionUnit: '1 colher sopa (10ml)', calories: 88, protein: 0, carbs: 0, fats: 10.0 }
        ]
      },
      {
        id: 'm-3',
        name: 'Lanche da Tarde / Pré-Treino de Performance',
        suggestedTime: '16:30',
        type: 'pre_treino',
        notes: 'Consumir 60 a 90 minutos antes do treino de força.',
        items: [
          { id: 'mi-12', foodId: 'f-11', foodName: 'Iogurte Natural Desnatado / Grego Light', portionGrams: 160, portionUnit: '1 pote (160g)', calories: 91, protein: 10.7, carbs: 9.1, fats: 0.5 },
          { id: 'mi-13', foodId: 'f-7', foodName: 'Whey Protein Concentrado 80%', portionGrams: 25, portionUnit: '25g', calories: 100, protein: 20.0, carbs: 1.8, fats: 1.5 },
          { id: 'mi-14', foodId: 'f-27', foodName: 'Morangos Frescos', portionGrams: 150, portionUnit: '150g', calories: 48, protein: 1.0, carbs: 11.0, fats: 0.4 },
          { id: 'mi-15', foodId: 'f-32', foodName: 'Pasta de Amendoim Integral 100%', portionGrams: 15, portionUnit: '1 colher sopa (15g)', calories: 90, protein: 4.1, carbs: 2.4, fats: 7.5 }
        ]
      },
      {
        id: 'm-4',
        name: 'Jantar Recuperador (Pós-Treino)',
        suggestedTime: '20:00',
        type: 'jantar',
        notes: 'Refeição de rápida recuperação muscular e reposição de glicogênio.',
        items: [
          { id: 'mi-16', foodId: 'f-2', foodName: 'Patinho Moído / Grelhado', portionGrams: 150, portionUnit: '150g', calories: 278, protein: 43.5, carbs: 0, fats: 10.8 },
          { id: 'mi-17', foodId: 'f-16', foodName: 'Batata Doce Cozida / Assada', portionGrams: 180, portionUnit: '180g', calories: 155, protein: 2.9, carbs: 36.0, fats: 0.2 },
          { id: 'mi-18', foodId: 'f-39', foodName: 'Abobrinha Italiana Grelhada', portionGrams: 120, portionUnit: '120g', calories: 20, protein: 1.4, carbs: 3.7, fats: 0.2 },
          { id: 'mi-19', foodId: 'f-42', foodName: 'Tomate Italiano em Rodelas', portionGrams: 100, portionUnit: '1 unidade', calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2 },
          { id: 'mi-20', foodId: 'f-9', foodName: 'Creatina Monohidratada 100% Pura', portionGrams: 5, portionUnit: '1 dosador (5g)', calories: 0, protein: 0, carbs: 0, fats: 0 }
        ]
      },
      {
        id: 'm-5',
        name: 'Ceia & Sono Anabólico',
        suggestedTime: '22:30',
        type: 'ceia',
        notes: 'Digestão lenta com magnésio para relaxamento neuromuscular.',
        items: [
          { id: 'mi-21', foodId: 'f-10', foodName: 'Queijo Cottage Zero / Baixo Teor', portionGrams: 100, portionUnit: '100g (3 colheres)', calories: 78, protein: 13.5, carbs: 3.0, fats: 1.2 },
          { id: 'mi-22', foodId: 'f-34', foodName: 'Castanha-do-Pará', portionGrams: 15, portionUnit: '3 unidades (15g)', calories: 98, protein: 2.1, carbs: 1.8, fats: 10.0 }
        ]
      }
    ]
  },
  {
    id: 'mp-2',
    title: 'Cardápio de Hipertrofia Limpa & Ganho de Força',
    description: 'Estratégia hipercalórica equilibrada com carboidratos complexos e distribuição proteica a cada 3-4 horas para maximizar a síntese proteica miofibrilar.',
    goal: 'Hipertrofia & Ganho de Massa',
    sport: 'Musculação / Hipertrofia',
    targetCalories: 2850,
    targetProteinGrams: 200,
    targetCarbsGrams: 360,
    targetFatsGrams: 70,
    isActive: false,
    createdAt: '2026-08-05',
    updatedAt: '2026-08-22',
    isTemplate: true,
    notes: 'Excelente para quem busca ganho de volume muscular com mínimo acúmulo de gordura.',
    meals: [
      {
        id: 'm-201',
        name: 'Café da Manhã Hipercalórico',
        suggestedTime: '07:00',
        type: 'cafe_manha',
        items: [
          { id: 'mi-201', foodId: 'f-5', foodName: 'Ovo Inteiro Cozido / Mexido', portionGrams: 150, portionUnit: '3 ovos (150g)', calories: 216, protein: 18.9, carbs: 1.5, fats: 15.0 },
          { id: 'mi-202', foodId: 'f-21', foodName: 'Pão Integral 100%', portionGrams: 75, portionUnit: '3 fatias (75g)', calories: 180, protein: 9.0, carbs: 33.0, fats: 2.2 },
          { id: 'mi-203', foodId: 'f-25', foodName: 'Banana Prata / Nanica', portionGrams: 120, portionUnit: '1 banana grande', calories: 107, protein: 1.3, carbs: 27.6, fats: 0.4 },
          { id: 'mi-204', foodId: 'f-32', foodName: 'Pasta de Amendoim Integral 100%', portionGrams: 25, portionUnit: '25g', calories: 150, protein: 6.8, carbs: 4.0, fats: 12.5 }
        ]
      },
      {
        id: 'm-202',
        name: 'Almoço Estrutural',
        suggestedTime: '12:00',
        type: 'almoco',
        items: [
          { id: 'mi-205', foodId: 'f-1', foodName: 'Peito de Frango Grelhado', portionGrams: 180, portionUnit: '180g', calories: 286, protein: 57.6, carbs: 0, fats: 4.5 },
          { id: 'mi-206', foodId: 'f-14', foodName: 'Arroz Branco Cozido', portionGrams: 220, portionUnit: '220g (8 colheres)', calories: 282, protein: 5.5, carbs: 61.6, fats: 0.7 },
          { id: 'mi-207', foodId: 'f-20', foodName: 'Feijão Carioca Cozido', portionGrams: 130, portionUnit: '1 concha cheia', calories: 99, protein: 6.2, carbs: 17.7, fats: 0.6 },
          { id: 'mi-208', foodId: 'f-31', foodName: 'Azeite de Oliva Extravirgem', portionGrams: 12, portionUnit: '12ml', calories: 106, protein: 0, carbs: 0, fats: 12.0 },
          { id: 'mi-209', foodId: 'f-37', foodName: 'Brócolis Cozido no Vapor', portionGrams: 100, portionUnit: '100g', calories: 35, protein: 2.8, carbs: 7.2, fats: 0.4 }
        ]
      },
      {
        id: 'm-203',
        name: 'Shake Pré-Treino de Potência',
        suggestedTime: '16:00',
        type: 'pre_treino',
        items: [
          { id: 'mi-210', foodId: 'f-7', foodName: 'Whey Protein Concentrado 80%', portionGrams: 35, portionUnit: '35g', calories: 140, protein: 28.0, carbs: 2.6, fats: 2.1 },
          { id: 'mi-211', foodId: 'f-19', foodName: 'Aveia em Flocos Finos / Grossos', portionGrams: 60, portionUnit: '60g', calories: 236, protein: 8.6, carbs: 40.0, fats: 4.8 },
          { id: 'mi-212', foodId: 'f-25', foodName: 'Banana Prata / Nanica', portionGrams: 100, portionUnit: '100g', calories: 89, protein: 1.1, carbs: 23.0, fats: 0.3 }
        ]
      },
      {
        id: 'm-204',
        name: 'Jantar Construtor',
        suggestedTime: '20:00',
        type: 'jantar',
        items: [
          { id: 'mi-213', foodId: 'f-2', foodName: 'Patinho Moído / Grelhado', portionGrams: 180, portionUnit: '180g', calories: 333, protein: 52.2, carbs: 0, fats: 13.0 },
          { id: 'mi-214', foodId: 'f-16', foodName: 'Batata Doce Cozida / Assada', portionGrams: 250, portionUnit: '250g', calories: 215, protein: 4.0, carbs: 50.0, fats: 0.3 },
          { id: 'mi-215', foodId: 'f-9', foodName: 'Creatina Monohidratada 100% Pura', portionGrams: 5, portionUnit: '5g', calories: 0, protein: 0, carbs: 0, fats: 0 }
        ]
      }
    ]
  },
  {
    id: 'mp-3',
    title: 'Cardápio de Performance & Resistência (Endurance / CrossFit)',
    description: 'Rico em carboidratos de rápida e média absorção, com eletrólitos e aminoácidos essenciais para suporte a treinos intensos e rápida recuperação celular.',
    goal: 'Performance & Resistência',
    sport: 'Corrida / Atletismo',
    targetCalories: 2450,
    targetProteinGrams: 165,
    targetCarbsGrams: 320,
    targetFatsGrams: 58,
    isActive: false,
    createdAt: '2026-08-10',
    updatedAt: '2026-08-24',
    isTemplate: true,
    notes: 'Hidratação deve ser complementada com água de coco ou isotônico natural durante treinos longos (>60 min).',
    meals: []
  }
];

export const INITIAL_WEIGHT_LOGS: WeightLogEntry[] = [
  { id: 'wl-1', date: '2026-07-07', weightKg: 87.0, bodyFatPercent: 23.5, waistCm: 94, mood: '💪 Focado', notes: 'Início da consultoria nutricional com Andréia Teixeira. Ajuste calórico e foco no treino.' },
  { id: 'wl-2', date: '2026-07-14', weightKg: 85.8, bodyFatPercent: 22.8, waistCm: 92.5, mood: '⚡ Energizado', notes: 'Menos inchaço e melhor disposição nos treinos da manhã.' },
  { id: 'wl-3', date: '2026-07-21', weightKg: 84.9, bodyFatPercent: 22.1, waistCm: 91.0, mood: '🔥 Excelente', notes: 'Consistência de 100% no cardápio prescrito. Mais força no supino e agachamento.' },
  { id: 'wl-4', date: '2026-07-28', weightKg: 84.0, bodyFatPercent: 21.5, waistCm: 90.0, mood: '💪 Focado', notes: 'Primeiro mês concluído com 3kg eliminados com qualidade.' },
  { id: 'wl-5', date: '2026-08-04', weightKg: 83.2, bodyFatPercent: 20.8, waistCm: 89.0, mood: '🔥 Excelente', notes: 'Definição abdominal começando a aparecer. Sono mais profundo.' },
  { id: 'wl-6', date: '2026-08-11', weightKg: 82.4, bodyFatPercent: 20.2, waistCm: 88.0, mood: '⚡ Energizado', notes: 'Ajustamos os carboidratos nos dias de pernas. Excelente resposta muscular.' },
  { id: 'wl-7', date: '2026-08-18', weightKg: 81.9, bodyFatPercent: 19.6, waistCm: 87.2, mood: '⚖️ Estável', notes: 'Semana com viagens a trabalho, mas segui as orientações de substituições.' },
  { id: 'wl-8', date: '2026-08-25', weightKg: 81.5, bodyFatPercent: 19.1, waistCm: 86.5, mood: '🔥 Excelente', notes: 'Meta de 76kg cada vez mais próxima. Rendimento nos treinos acima do esperado!' }
];

export const RECIPES_DATA: Recipe[] = [
  {
    id: 'rec-1',
    title: 'Panqueca Proteica de Aveia, Banana e Canela',
    category: 'Pré-Treino',
    prepTimeMinutes: 10,
    servings: 1,
    calories: 320,
    protein: 28,
    carbs: 42,
    fats: 5,
    sportFocus: 'Ideal para 1h antes do treino de musculação ou corrida',
    ingredients: [
      '1 banana média madura amassada',
      '1 ovo inteiro + 2 claras',
      '30g de aveia em flocos finos',
      '15g de Whey Protein de baunilha ou sem sabor',
      '1 colher (café) de canela em pó',
      '1 colher (café) de fermento químico em pó'
    ],
    instructions: [
      'Em um bowl, amasse a banana e misture os ovos e as claras batendo com um garfo.',
      'Adicione a aveia, o Whey Protein e a canela até formar uma massa homogênea.',
      'Por último, misture delicadamente o fermento.',
      'Aqueça uma frigideira antiaderente untada com um fio de óleo de coco ou azeite.',
      'Despeje a massa em fogo baixo, tampe e doure dos dois lados por cerca de 2 minutos cada.'
    ],
    nutriTip: 'Dica da Nutri Andréia Teixeira: A combinação da banana com a aveia fornece carboidratos de absorção gradual, mantendo sua glicemia estável durante todo o treino de alta intensidade.'
  },
  {
    id: 'rec-2',
    title: 'Bowl Anabólico de Iogurte Grego, Frutas Vermelhas e Pasta de Amendoim',
    category: 'Pós-Treino',
    prepTimeMinutes: 5,
    servings: 1,
    calories: 295,
    protein: 31,
    carbs: 26,
    fats: 8,
    sportFocus: 'Recuperação muscular rápida e suporte anti-inflamatório',
    ingredients: [
      '170g de iogurte grego natural ou desnatado',
      '20g de Whey Protein Isolado',
      '80g de morangos ou mirtilos frescos',
      '15g de pasta de amendoim integral',
      '1 colher (sobremesa) de sementes de chia'
    ],
    instructions: [
      'Em uma tigela funda, misture o iogurte com o Whey Protein com uma colher até ficar cremoso.',
      'Higienize e corte as frutas vermelhas.',
      'Distribua as frutas por cima do creme proteico.',
      'Finalize com o fio de pasta de amendoim e as sementes de chia.'
    ],
    nutriTip: 'Dica da Nutri Andréia Teixeira: As antocianinas das frutas vermelhas atuam diminuindo o estresse oxidativo pós-treino, enquanto o Whey e a caseína do iogurte garantem oferta sustentada de aminoácidos.'
  },
  {
    id: 'rec-3',
    title: 'Filé de Tilápia em Crosta de Ervas com Batata Doce Rústica',
    category: 'Almoço & Jantar',
    prepTimeMinutes: 25,
    servings: 2,
    calories: 380,
    protein: 38,
    carbs: 40,
    fats: 6,
    sportFocus: 'Almoço equilibrado de fácil digestão para atletas',
    ingredients: [
      '300g de filés de tilápia frescos',
      '300g de batata doce com casca higienizada',
      '1 colher (sopa) de azeite de oliva extravirgem',
      '1 colher (sopa) de alecrim e orégano frescos',
      '1 dente de alho picado e suco de 1 limão',
      'Sal marinho e pimenta-do-reino a gosto'
    ],
    instructions: [
      'Corte as batatas doces em rodelas ou canoas. Tempere com metade do azeite, alecrim e sal.',
      'Leve as batatas à Airfryer a 190°C por 18 minutos até dourarem.',
      'Tempere os filés com limão, alho, sal, pimenta e as ervas.',
      'Grelhe a tilápia em frigideira quente com o restante do azeite por 3 a 4 minutos de cada lado.',
      'Sirva com uma generosa porção de salada verde crua.'
    ],
    nutriTip: 'Dica da Nutri Andréia Teixeira: A tilápia é uma das fontes de proteína mais magras e de mais rápida digestibilidade, excelente para quem treina no final do dia e precisa jantar sem pesar o estômago.'
  },
  {
    id: 'rec-4',
    title: 'Mousse Proteico Fit de Cacau 70% com Abacate',
    category: 'Doces & Sobremesas Fit',
    prepTimeMinutes: 8,
    servings: 2,
    calories: 210,
    protein: 16,
    carbs: 14,
    fats: 11,
    sportFocus: 'Controle de compulsão por doces e aporte de gorduras monoinsaturadas',
    ingredients: [
      '100g de abacate maduro',
      '30g de Whey Protein sabor chocolate',
      '1 colher (sopa) de cacau em pó 100% alcalino',
      '50ml de leite vegetal ou desnatado',
      'Adoçante natural (eritritol ou estévia) a gosto'
    ],
    instructions: [
      'Coloque o abacate, o Whey Protein, o cacau em pó e o leite no liquidificador ou mixer.',
      'Bata em velocidade alta por 2 minutos até atingir consistência de mousse aveludado.',
      'Ajuste o dulçor com adoçante se desejar.',
      'Leve à geladeira por 30 minutos antes de consumir.'
    ],
    nutriTip: 'Dica da Nutri Andréia Teixeira: O abacate fornece ácido oleico e fitoesteróis, além de glutationa, um potente antioxidante que auxilia na saúde celular e na saciedade prolongada.'
  },
  {
    id: 'rec-5',
    title: 'Isotônico Caseiro Natural para Treinos Longos',
    category: 'Pré-Treino',
    prepTimeMinutes: 5,
    servings: 1,
    calories: 95,
    protein: 1,
    carbs: 22,
    fats: 0,
    sportFocus: 'Hidratação e eletrólitos para treinos >60 min (corrida, ciclismo, futebol)',
    ingredients: [
      '300ml de água de coco integral',
      '200ml de água mineral filtrada',
      'Suco de 1 limão tahiti',
      '1 colher (sobremesa) rasa de mel de abelha ou açúcar mascavo',
      '1 pitada generosa (1g) de sal integral / marinho'
    ],
    instructions: [
      'Em uma garrafa squeeze térmica, adicione a água de coco e a água mineral.',
      'Esprema o suco de limão.',
      'Adicione o mel e o sal marinho.',
      'Agite bem até dissolver completamente e consuma em pequenos goles a cada 15-20 minutos de treino.'
    ],
    nutriTip: 'Dica da Nutri Andréia Teixeira: Essa bebida repõe potássio, sódio e carboidrato de rápida oxidação, prevenindo cãibras e queda de glicose no sangue durante esforços prolongados.'
  },
  {
    id: 'rec-6',
    title: 'Muffin Salgado Proteico de Frango Desfiado e Queijo Cottage',
    category: 'Lanches Proteicos',
    prepTimeMinutes: 20,
    servings: 4,
    calories: 145,
    protein: 19,
    carbs: 6,
    fats: 4,
    sportFocus: 'Praticidade para marmitas e lanches intermediários no trabalho',
    ingredients: [
      '200g de peito de frango cozido e desfiado',
      '3 ovos inteiros',
      '3 colheres (sopa) de queijo cottage ou ricota fresca',
      '1 colher (sopa) de farinha de aveia ou de amêndoas',
      'Salsinha picada, cebola, tomate em cubinhos e sal a gosto',
      '1 colher (chá) de fermento químico'
    ],
    instructions: [
      'Bata os ovos com o cottage, o sal e os temperos em uma vasilha.',
      'Adicione o frango desfiado, o tomate e a farinha de aveia.',
      'Misture o fermento por último.',
      'Distribua em 4 forminhas de silicone para muffin.',
      'Asse em forno pré-aquecido a 180°C por 18 a 20 minutos ou na Airfryer a 160°C por 12 minutos.'
    ],
    nutriTip: 'Dica da Nutri Andréia Teixeira: Pode ser congelado por até 30 dias. Basta aquecer por 40 segundos no micro-ondas para ter um lanche com quase 20g de proteína de alto valor biológico.'
  }
];

export const ARTICLES_DATA: ArticleTip[] = [
  {
    id: 'art-1',
    title: 'Os 5 Pilares do Emagrecimento Sem Perder Massa Magra',
    category: 'Emagrecimento',
    readingTimeMinutes: 4,
    author: 'Andréia Teixeira - Nutricionista Esportiva',
    publishDate: '2026-08-15',
    summary: 'Aprenda como queimar gordura de forma consistente mantendo seu tônus muscular através de déficit calórico inteligente e ingestão proteica correta.',
    keyTakeaways: [
      'Déficit calórico moderado (300 a 500 kcal/dia) é superior a cortes radicais.',
      'Proteína diária entre 1,8g a 2,2g por kg de peso corporal protege os músculos.',
      'O treinamento resistido com pesos é o principal estímulo anti-catabólico.',
      'Sono de 7-8 horas regula a grelina (fome) e a leptina (saciedade).'
    ],
    content: `Quando o objetivo é emagrecimento para praticantes de esportes e musculação, o maior desafio não é apenas perder peso na balança, mas sim reduzir gordura corporal preservando ao máximo o tecido muscular metabolicamente ativo.

1. **Evite Déficits Extremos**: Dietas com restrição muito severa (>1000 kcal de corte) reduzem drasticamente a taxa metabólica basal, desregulam hormônios da tireoide e aumentam a perda de massa magra. O déficit ideal é de 15% a 25% do seu Gasto Energético Total.

2. **Mantenha a Proteína Elevada**: Em fase de emagrecimento, a necessidade proteica aumenta. Consuma entre 1,8g e 2,2g de proteína por kg de peso (ex: alguém com 80kg deve ingerir ~160g de proteína diária), distribuída ao longo de 3 a 5 refeições.

3. **Não Elimine Carboidratos Completamente**: O carboidrato poupa proteína de ser usada como fonte de energia e sustenta a intensidade do treino de força. Prefira carboidratos com alto índice de saciedade: batata doce, aveia, frutas e feijão.

4. **Treine Pesado com Progressão**: O estímulo mecânico do treino com pesos envia ao corpo o sinal biológico de que os músculos são necessários e não devem ser consumidos.

5. **Monitore Medidas e Fotos**: A balança nem sempre reflete a recomposição corporal. Acompanhe a circunferência da cintura e a definição no espelho.`
  },
  {
    id: 'art-2',
    title: 'Timing de Nutrientes: O que Comer Antes, Durante e Depois do Treino',
    category: 'Timing de Nutrientes',
    readingTimeMinutes: 5,
    author: 'Andréia Teixeira - Nutricionista Esportiva',
    publishDate: '2026-08-18',
    summary: 'Guia prático para otimizar o fornecimento de energia durante o treino e acelerar a recuperação celular pós-treino.',
    keyTakeaways: [
      'Pré-treino (1h a 2h antes): Carboidratos complexos + proteína magra de fácil digestão.',
      'Durante o treino: Água para treinos <60min; eletrólitos e carboidratos para treinos >60-90min.',
      'Pós-treino: 20g a 40g de proteína de alto valor biológico + carboidratos para repor glicogênio.',
      'O total diário de nutrientes continua sendo mais importante que a janela pontual.'
    ],
    content: `O timing nutricional é a sincronização das suas refeições com a sua sessão de exercícios para extrair o máximo de desempenho e recuperação.

**Pré-Treino (60 a 90 minutos antes):**
O objetivo é garantir glicose sanguínea estável sem gerar desconforto gástrico.
- Exemplos: Panqueca de aveia com banana e Whey; Pão integral com ovos mexidos; Iogurte com frutas e aveia.
- Evite excesso de gorduras e fibras volumosas nos 30 minutos que antecedem o treino para prevenir lentidão gástrica.

**Intra-Treino:**
- Para treinos de musculação convencionais de 50-70 minutos: Apenas água fresca (500 a 800ml/hora).
- Para corridas, pedaladas ou treinos duplos >75 minutos: 30g a 60g de carboidratos em gel ou bebida isotônica com eletrólitos (sódio e potássio).

**Pós-Treino:**
- O foco é cessar o catabolismo muscular e estimular a via mTOR de síntese proteica.
- Ingestão de 20g a 40g de proteína (Whey Protein, frango, ovos, peixe) combinada com carboidratos para repletar o glicogênio muscular.`
  },
  {
    id: 'art-3',
    title: 'Guia de Suplementação Esportiva Baseada em Evidências',
    category: 'Suplementação',
    readingTimeMinutes: 6,
    author: 'Andréia Teixeira - Nutricionista Esportiva',
    publishDate: '2026-08-20',
    summary: 'Descubra quais suplementos realmente possuem comprovação científica de eficácia (Grau A de evidência) e como utilizá-los corretamente.',
    keyTakeaways: [
      'Creatina Monohidratada: 3g a 5g diários, todos os dias, com qualquer refeição.',
      'Whey Protein: Praticidade e alta concentração de leucina para atingir a meta proteica.',
      'Cafeína (3 a 6mg/kg): Melhora força, foco e potência em doses 45min pré-treino.',
      'Beta-Alanina: Reduz a fadiga muscular em exercícios intensos de 1 a 4 minutos.',
      'Suplemento não substitui alimentação de base equilibrada.'
    ],
    content: `No mercado da nutrição esportiva existem centenas de produtos, mas apenas alguns possuem eficácia comprovada pelo Comitê Olímpico Internacional (COI) e pela Sociedade Internacional de Nutrição Esportiva (ISSN).

1. **Creatina Monohidratada**:
   - É o suplemento mais estudado do mundo. Aumenta os estoques de fosfocreatina intramuscular, gerando mais força, potência e ganho de massa magra.
   - Como tomar: 3g a 5g por dia, de forma crônica (todos os dias, inclusive sem treino). Não precisa de fase de saturação obrigatória.

2. **Whey Protein (Concentrado / Isolado)**:
   - Extraído do soro do leite, possui perfil completo de aminoácidos com alto teor de leucina.
   - Serve como facilitador alimentar para atingir sua meta proteica diária com praticidade e sabor.

3. **Cafeína Anidra**:
   - Potente ergogênico que atua no sistema nervoso central bloqueando receptores de adenosina, reduzindo a percepção de esforço e aumentando a taxa de disparo neuronal.
   - Dose: 3 a 6mg por kg de peso, consumida 45-60 min antes do exercício. Evite após as 16h para não prejudicar o sono.

4. **Beta-Alanina**:
   - Precursor de carnosina intramuscular, atuando como tamponante do ácido lático em esforços de alta intensidade (CrossFit, lutas, tiros de corrida).
   - Dose: 3,2g a 6,4g diários divididos ao longo do dia para evitar parestesia (formigamento).`
  },
  {
    id: 'art-4',
    title: 'Hidratação no Esporte: Como Calcular Sua Necessidade Real',
    category: 'Hidratação',
    readingTimeMinutes: 3,
    author: 'Andréia Teixeira - Nutricionista Esportiva',
    publishDate: '2026-08-22',
    summary: 'A desidratação de apenas 2% do peso corporal já reduz sua força e resistência em até 15%. Saiba como se manter hidratado.',
    keyTakeaways: [
      'Cálculo base: 35ml a 45ml de água por kg de peso corporal ao dia.',
      'Reposição pós-treino: 1,5L de líquido para cada 1kg de peso perdido em suor.',
      'A cor da urina (amarelo palha claro) é o melhor termômetro visual diário.'
    ],
    content: `A água é o nutriente mais negligenciado pelos atletas. Músculos são compostos por cerca de 75% de água. Quando você está desidratado:
- O volume plasmático cai e a frequência cardíaca sobe.
- A temperatura corporal aumenta e a fadiga muscular se instala precocemente.

**Fórmula de Cálculo Rápido:**
- Dia a dia: Peso atual (kg) x 40ml = Quantidade diária mínima.
- Exemplo: 80kg x 40 = 3.200ml (3,2 Litros/dia).

Nos dias de treino intenso em clima quente, adicione 500ml a 1000ml extras durante a sessão.`
  },
  {
    id: 'art-5',
    title: 'Tabela Prática de Substituições Inteligentes de Alimentos',
    category: 'Receitas & Hábitos',
    readingTimeMinutes: 4,
    author: 'Andréia Teixeira - Nutricionista Esportiva',
    publishDate: '2026-08-23',
    summary: 'Flexibilidade sem perder os resultados: saiba como trocar fontes de carboidratos, proteínas e gorduras mantendo as calorias e macronutrientes do cardápio.',
    keyTakeaways: [
      '100g de Arroz Branco cozido ≈ 100g de Batata Doce ≈ 120g de Batata Inglesa ≈ 30g de Aveia.',
      '100g de Peito de Frango ≈ 100g de Patinho ≈ 120g de Tilápia ≈ 30g de Whey Protein.',
      '10g de Azeite de Oliva ≈ 15g de Pasta de Amendoim ≈ 60g de Abacate ≈ 15g de Castanhas.'
    ],
    content: `Uma das bases da metodologia da Nutricionista Andréia Teixeira é a aderência a longo prazo. Se você não tem frango hoje, pode comer patinho moído ou tilápia sem culpa, desde que respeite as equivalências:

**Equivalências Proteicas (~30g de Proteína pura):**
- 100g de Peito de Frango grelhado
- 110g de Patinho moído grelhado
- 125g de Tilápia ou Saint Peter grelhada
- 30g de Whey Protein Isolado/Concentrado
- 4 ovos inteiros + 2 claras

**Equivalências de Carboidratos (~25g a 30g de Carboidratos):**
- 100g de Arroz branco ou integral cozido
- 120g de Batata doce cozida
- 160g de Batata inglesa cozida
- 35g de Aveia em flocos
- 2 fatias de Pão 100% integral
- 130g de Mandioca / Aipim

**Equivalências de Gorduras Boas (~10g de Lipídios):**
- 10ml (1 colher de sopa rasa) de Azeite de Oliva Extravirgem
- 18g de Pasta de Amendoim integral
- 70g de Abacate fresco
- 15g de Castanha-do-Pará (3 unidades)`
  }
];
