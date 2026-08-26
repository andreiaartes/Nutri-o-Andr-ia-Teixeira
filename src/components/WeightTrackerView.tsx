import React, { useState } from 'react';
import { 
  TrendingDown, 
  TrendingUp, 
  PlusCircle, 
  Trash2, 
  Target, 
  Calendar, 
  Award, 
  Sparkles, 
  Activity, 
  CheckCircle2, 
  Scale, 
  X,
  Smile,
  ArrowDownRight,
  ArrowUpRight,
  HelpCircle,
  FileSpreadsheet
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  ReferenceLine 
} from 'recharts';
import confetti from 'canvas-confetti';
import { WeightLogEntry, UserProfile } from '../types';
import { calculateBMI, formatBRDate } from '../utils/nutritionCalculators';
import { NUTRITIONIST_INFO } from '../data/mockData';

interface WeightTrackerViewProps {
  weightLogs: WeightLogEntry[];
  userProfile: UserProfile;
  onAddWeightLog: (entry: WeightLogEntry) => void;
  onDeleteWeightLog: (id: string) => void;
}

export const WeightTrackerView: React.FC<WeightTrackerViewProps> = ({
  weightLogs,
  userProfile,
  onAddWeightLog,
  onDeleteWeightLog
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [newDate, setNewDate] = useState(new Date().toISOString().split('T')[0]);
  const [newWeight, setNewWeight] = useState<number>(userProfile.currentWeightKg || 80);
  const [newBodyFat, setNewBodyFat] = useState<string>('');
  const [newWaist, setNewWaist] = useState<string>('');
  const [newMood, setNewMood] = useState<WeightLogEntry['mood']>('🔥 Excelente');
  const [newNotes, setNewNotes] = useState<string>('');
  const [timeRange, setTimeRange] = useState<'all' | '30days' | '60days'>('all');

  // Sorted weight logs
  const sortedLogs = [...weightLogs].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  // Latest log & calculations
  const latestLog = sortedLogs.length > 0 ? sortedLogs[sortedLogs.length - 1] : null;
  const currentWeight = latestLog ? latestLog.weightKg : userProfile.currentWeightKg;
  const initialWeight = userProfile.initialWeightKg || (sortedLogs[0] ? sortedLogs[0].weightKg : currentWeight);
  const targetWeight = userProfile.targetWeightKg;

  const totalDeltaKg = Number((currentWeight - initialWeight).toFixed(1));
  const remainingKg = Number((currentWeight - targetWeight).toFixed(1));
  
  const totalGoalSpan = Math.abs(initialWeight - targetWeight);
  const progressSpan = Math.abs(initialWeight - currentWeight);
  const isLossGoal = initialWeight > targetWeight;
  const progressPercent = totalGoalSpan > 0 
    ? Math.min(100, Math.max(0, Math.round((progressSpan / totalGoalSpan) * 100)))
    : 100;

  const bmiInfo = calculateBMI(currentWeight, userProfile.heightCm);

  // Filter logs based on time range
  const filteredLogs = sortedLogs.filter(log => {
    if (timeRange === 'all') return true;
    const logDate = new Date(log.date).getTime();
    const now = new Date().getTime();
    const daysDiff = (now - logDate) / (1000 * 3600 * 24);
    if (timeRange === '30days') return daysDiff <= 30;
    if (timeRange === '60days') return daysDiff <= 60;
    return true;
  });

  // Prepare chart data
  const chartData = filteredLogs.map(log => ({
    date: formatBRDate(log.date),
    rawDate: log.date,
    peso: log.weightKg,
    meta: targetWeight,
    gordura: log.bodyFatPercent,
    cintura: log.waistCm,
    mood: log.mood,
    notes: log.notes
  }));

  // Min and max for Y-Axis
  const weightValues = filteredLogs.map(l => l.weightKg);
  const minVal = Math.min(...weightValues, targetWeight) - 2;
  const maxVal = Math.max(...weightValues, targetWeight) + 2;

  const handleSaveLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWeight || newWeight <= 0) return;

    const entry: WeightLogEntry = {
      id: 'wl-' + Date.now(),
      date: newDate,
      weightKg: Number(newWeight),
      bodyFatPercent: newBodyFat ? Number(newBodyFat) : undefined,
      waistCm: newWaist ? Number(newWaist) : undefined,
      mood: newMood,
      notes: newNotes.trim() || undefined
    };

    onAddWeightLog(entry);
    setModalOpen(false);

    // Confetti celebration if close to goal or significant milestone
    if (Math.abs(entry.weightKg - targetWeight) <= 0.5 || progressPercent >= 90) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Safe fallback
      }
    }

    // Reset form
    setNewNotes('');
  };

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Data,Peso (kg),Gordura (%),Cintura (cm),Disposicao,Observacoes\n';
    sortedLogs.forEach(l => {
      csvContent += `${l.date},${l.weightKg},${l.bodyFatPercent || ''},${l.waistCm || ''},"${l.mood || ''}","${(l.notes || '').replace(/"/g, '""')}"\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Evolucao_Peso_${userProfile.name.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">
              ACOMPANHAMENTO ANTROPOMÉTRICO
            </span>
            <span className="text-xs text-slate-400">• Orientação Nutricional Esportiva</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading mt-1">
            Registro & Gráfico de Evolução de Peso
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Acompanhe o ritmo de redução de gordura e ganho de massa magra de forma visual e precisa.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 transition-colors"
            title="Exportar dados para planilha Excel / CSV"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
            Exportar CSV
          </button>

          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
          >
            <PlusCircle className="w-4 h-4 mr-1.5" />
            Novo Registro de Peso
          </button>
        </div>
      </div>

      {/* Main KPI Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Current Weight */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Peso Atual</span>
            <Scale className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-heading">
            {currentWeight} <span className="text-sm font-normal text-slate-500">kg</span>
          </div>
          <div className="flex items-center text-xs pt-1 font-semibold">
            {totalDeltaKg < 0 ? (
              <span className="text-emerald-700 flex items-center">
                <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
                {Math.abs(totalDeltaKg)} kg eliminados
              </span>
            ) : totalDeltaKg > 0 ? (
              <span className="text-blue-700 flex items-center">
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                +{totalDeltaKg} kg ganhos
              </span>
            ) : (
              <span className="text-slate-500">Peso inicial mantido</span>
            )}
          </div>
        </div>

        {/* Card 2: Target Weight */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Peso Meta</span>
            <Target className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-heading">
            {targetWeight} <span className="text-sm font-normal text-slate-500">kg</span>
          </div>
          <p className="text-xs text-slate-500 pt-1">
            Faltam <strong className="text-slate-800">{Math.abs(remainingKg)} kg</strong> para o objetivo final
          </p>
        </div>

        {/* Card 3: % Progress */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Progresso até a Meta</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-700 font-heading">
            {progressPercent}%
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-emerald-600 to-teal-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Card 4: BMI Status */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Índice IMC</span>
            <Activity className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-heading">
            {bmiInfo.bmi}
          </div>
          <div className="pt-1">
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${bmiInfo.colorClass}`}>
              {bmiInfo.category}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Evolution Chart */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900 font-heading flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-emerald-600" />
              Curva Histórica de Evolução Corporal
            </h2>
            <p className="text-xs text-slate-500">
              Linha pontilhada verde indica a meta definida ({targetWeight} kg)
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold text-slate-600">
            <button
              onClick={() => setTimeRange('all')}
              className={`px-3 py-1 rounded-lg transition-colors ${timeRange === 'all' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'hover:text-slate-900'}`}
            >
              Todo Período
            </button>
            <button
              onClick={() => setTimeRange('60days')}
              className={`px-3 py-1 rounded-lg transition-colors ${timeRange === '60days' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'hover:text-slate-900'}`}
            >
              Últimos 60 dias
            </button>
            <button
              onClick={() => setTimeRange('30days')}
              className={`px-3 py-1 rounded-lg transition-colors ${timeRange === '30days' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'hover:text-slate-900'}`}
            >
              Últimos 30 dias
            </button>
          </div>
        </div>

        {/* Chart render */}
        <div className="h-72 w-full pt-2">
          {chartData.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-400 text-sm">
              Nenhum dado registrado para este período.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 11, fill: '#64748b' }} 
                  axisLine={{ stroke: '#e2e8f0' }} 
                  tickLine={false} 
                />
                <YAxis 
                  domain={[Math.floor(minVal), Math.ceil(maxVal)]} 
                  tick={{ fontSize: 11, fill: '#64748b' }} 
                  axisLine={{ stroke: '#e2e8f0' }} 
                  tickLine={false}
                  unit="kg"
                />
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl border border-slate-800 text-xs space-y-1">
                          <p className="font-bold text-emerald-400">{data.date}</p>
                          <p className="text-sm font-black">{data.peso} kg</p>
                          {data.gordura && (
                            <p className="text-slate-300">Gordura: <strong className="text-white">{data.gordura}%</strong></p>
                          )}
                          {data.cintura && (
                            <p className="text-slate-300">Cintura: <strong className="text-white">{data.cintura} cm</strong></p>
                          )}
                          {data.mood && (
                            <p className="text-slate-300">Disposição: <span className="text-white">{data.mood}</span></p>
                          )}
                          {data.notes && (
                            <p className="text-slate-400 italic pt-1 border-t border-slate-800 max-w-xs">{data.notes}</p>
                          )}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine 
                  y={targetWeight} 
                  stroke="#10b981" 
                  strokeDasharray="4 4" 
                  strokeWidth={2}
                  label={{ value: `Meta: ${targetWeight}kg`, fill: '#059669', fontSize: 11, position: 'right' }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="peso" 
                  stroke="#059669" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#weightGradient)" 
                  dot={{ r: 4, fill: '#059669', stroke: '#ffffff', strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: '#047857', stroke: '#ffffff', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Historical Logs Table */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 font-heading">
            Histórico Detalhado de Pesagens ({sortedLogs.length} registros)
          </h3>
          
          <button
            onClick={() => setModalOpen(true)}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
          >
            <PlusCircle className="w-4 h-4" />
            Adicionar Registro
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px]">
                <th className="pb-2.5 font-bold">Data</th>
                <th className="pb-2.5 font-bold text-center">Peso</th>
                <th className="pb-2.5 font-bold text-center">% Gordura</th>
                <th className="pb-2.5 font-bold text-center">Cintura</th>
                <th className="pb-2.5 font-bold text-center">Disposição</th>
                <th className="pb-2.5 font-bold">Observações do Atleta / Nutricionista</th>
                <th className="pb-2.5 font-bold text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedLogs.slice().reverse().map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 font-semibold text-slate-800 whitespace-nowrap">
                    {formatBRDate(log.date)}
                  </td>
                  <td className="py-3 px-2 text-center font-extrabold text-slate-900 text-sm">
                    {log.weightKg} kg
                  </td>
                  <td className="py-3 px-2 text-center text-slate-600">
                    {log.bodyFatPercent ? `${log.bodyFatPercent}%` : '—'}
                  </td>
                  <td className="py-3 px-2 text-center text-slate-600">
                    {log.waistCm ? `${log.waistCm} cm` : '—'}
                  </td>
                  <td className="py-3 px-2 text-center">
                    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full text-[11px] font-medium">
                      {log.mood || '💪 Focado'}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-slate-600 text-xs max-w-xs truncate">
                    {log.notes || '—'}
                  </td>
                  <td className="py-3 text-center">
                    <button
                      onClick={() => onDeleteWeightLog(log.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors"
                      title="Excluir este registro"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Weight Log Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <form onSubmit={handleSaveLog} className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden space-y-4 p-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-heading">
                    Registrar Peso de Hoje
                  </h3>
                  <p className="text-xs text-slate-500">Registre pela manhã em jejum para maior precisão</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Data da Pesagem</label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-emerald-800 block mb-1">Peso na Balança (kg) *</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    min="30"
                    max="250"
                    value={newWeight}
                    onChange={(e) => setNewWeight(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-emerald-300 rounded-lg text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">% Gordura Corporal (Opcional)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 21.5"
                    value={newBodyFat}
                    onChange={(e) => setNewBodyFat(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Cintura em cm (Opcional)</label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="Ex: 88.0"
                    value={newWaist}
                    onChange={(e) => setNewWaist(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Sensação / Disposição no Treino</label>
                <select
                  value={newMood}
                  onChange={(e) => setNewMood(e.target.value as any)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold"
                >
                  <option value="🔥 Excelente">🔥 Excelente (Alta energia e foco)</option>
                  <option value="💪 Focado">💪 Focado (Cumprindo 100% da dieta)</option>
                  <option value="⚡ Energizado">⚡ Energizado (Bom rendimento nos treinos)</option>
                  <option value="⚖️ Estável">⚖️ Estável (Em manutenção e adaptação)</option>
                  <option value="😴 Cansado">😴 Cansado (Necessitando de ajuste calórico/sono)</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Notas / Observações</label>
                <textarea
                  rows={2}
                  placeholder="Ex: Treino de pernas ontem, boa digestão, sem retenção de líquidos..."
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-3 py-2 text-xs text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-xs"
              >
                Salvar Registro
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
