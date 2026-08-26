import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  Instagram, 
  MapPin, 
  ShieldCheck, 
  X, 
  Send, 
  CheckCircle, 
  Sparkles, 
  Calendar, 
  Clock, 
  MessageSquare,
  Award,
  HeartHandshake
} from 'lucide-react';
import { NUTRITIONIST_INFO } from '../data/mockData';
import { UserProfile } from '../types';

interface ContactAndSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
}

export const ContactAndSupportModal: React.FC<ContactAndSupportModalProps> = ({
  isOpen,
  onClose,
  userProfile
}) => {
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [sport, setSport] = useState(userProfile.primarySport);
  const [consultType, setConsultType] = useState<'online' | 'presencial'>('online');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSentSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center font-black text-base shadow-xs">
              AT
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Contato & Consultoria Nutricional
              </h3>
              <p className="text-xs text-slate-500">
                Atendimento com a Nutricionista <strong>{NUTRITIONIST_INFO.name}</strong> ({NUTRITIONIST_INFO.crn.split('/')[0].trim()})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-700">
          {/* Nutritionist Hero Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-900 text-white shadow-md relative overflow-hidden">
            <div className="relative z-10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 border border-emerald-400/30 text-emerald-300">
                    Responsável Técnica & Consultora
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black font-heading mt-1">
                    {NUTRITIONIST_INFO.name}
                  </h2>
                  <p className="text-xs text-emerald-200 font-semibold">
                    {NUTRITIONIST_INFO.title} • {NUTRITIONIST_INFO.crn}
                  </p>
                </div>

                <div className="flex flex-col gap-1 text-xs">
                  <a 
                    href={`mailto:${NUTRITIONIST_INFO.email}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-emerald-400" />
                    {NUTRITIONIST_INFO.email}
                  </a>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-slate-300 text-[11px]">
                    <Instagram className="w-3.5 h-3.5 text-pink-400" />
                    {NUTRITIONIST_INFO.instagram}
                  </span>
                </div>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
                {NUTRITIONIST_INFO.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-white/10 text-[11px] text-slate-200">
                {NUTRITIONIST_INFO.specialties.map((spec, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Methods / Form */}
          {sentSuccess ? (
            <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-emerald-950 font-heading">
                Mensagem Enviada com Sucesso!
              </h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Obrigado pelo contato, <strong>{name}</strong>! A equipe da Nutricionista Andréia Teixeira responderá em até 24 horas úteis no seu e-mail ou WhatsApp.
              </p>
              <button
                onClick={() => setSentSuccess(false)}
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl transition-colors"
              >
                Enviar Outra Mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-emerald-700" />
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide">
                  Agendar Consulta ou Tirar Dúvidas
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Seu Nome *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Seu E-mail de Contato *</label>
                  <input
                    type="email"
                    required
                    placeholder="seu.email@exemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">WhatsApp / Telefone</label>
                  <input
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Modalidade Esportiva</label>
                  <input
                    type="text"
                    value={sport}
                    onChange={(e) => setSport(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Tipo de Atendimento</label>
                  <select
                    value={consultType}
                    onChange={(e) => setConsultType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold"
                  >
                    <option value="online">Online (Videochamada)</option>
                    <option value="presencial">Presencial (Consultório)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Mensagem ou Dúvida Específica</label>
                <textarea
                  rows={3}
                  placeholder="Conte um pouco sobre sua rotina de treinos, dificuldades com a dieta ou objetivos que deseja alcançar..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="text-[11px] text-slate-500">
                  Canal oficial de suporte: <strong className="text-emerald-700">{NUTRITIONIST_INFO.email}</strong>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  Enviar Solicitação
                </button>
              </div>
            </form>
          )}

          {/* Quick FAQ */}
          <div className="space-y-3 pt-2">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Perguntas Frequentes sobre a Consultoria
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <strong className="text-slate-900 block">Como funciona a consulta online?</strong>
                <p className="text-slate-600 leading-relaxed">
                  Realizamos uma videochamada de 60 minutos para anamnese profunda da sua rotina, histórico de exames e treinos. O plano personalizado é liberado diretamente no seu acesso ao aplicativo.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <strong className="text-slate-900 block">Com que frequência o cardápio é ajustado?</strong>
                <p className="text-slate-600 leading-relaxed">
                  A cada 4 a 6 semanas, ou sempre que seu peso atingir um novo platô ou mudar sua periodização de treino.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 rounded-xl"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
