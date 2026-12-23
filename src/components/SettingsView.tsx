import React, { useState } from 'react';
import { AppView } from '../types';
import { 
  Settings, 
  MapPin, 
  Clock, 
  Bell, 
  Smartphone, 
  ShieldCheck, 
  CreditCard, 
  Store,
  ChevronRight,
  Database,
  Users,
  AlertTriangle,
  Mail,
  MessageCircle,
  Vibrate,
  QrCode,
  Lock,
  User,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PixConfig } from '../types';

interface SettingsViewProps {
  onNavigate: (view: AppView) => void;
  pixConfig?: PixConfig;
  onUpdatePix?: (newConfig: PixConfig) => void;
}

export default function SettingsView({ onNavigate, pixConfig, onUpdatePix }: SettingsViewProps) {
  const [showNotificationDetails, setShowNotificationDetails] = useState(false);
  const [showPixDetails, setShowPixDetails] = useState(false);
  const [stockAlerts, setStockAlerts] = useState(true);
  const [threshold, setThreshold] = useState(20);
  const [alertChannels, setAlertChannels] = useState({
    push: true,
    email: false,
    sms: false
  });

  const [localPix, setLocalPix] = useState<PixConfig>(pixConfig || {
    key: '',
    merchantName: '',
    merchantCity: ''
  });

  const sections = [
    {
      title: 'Financeiro',
      items: [
        { id: 'pix', icon: QrCode, label: 'Pagamentos Pix', desc: 'Configurar chave de recebimento e beneficiário', color: 'emerald', active: showPixDetails },
        { id: 'billing', icon: CreditCard, label: 'Assinatura', desc: 'Plano atual e fatura', color: 'slate' },
      ]
    },
    {
      title: 'Geral',
      items: [
        { id: 'profile', icon: Store, label: 'Perfil do Restaurante', desc: 'Nome, logo e informações de contato', color: 'indigo' },
        { id: 'zones', icon: MapPin, label: 'Zonas e Mesas', desc: 'Configurar mapa de salão e QR Codes', color: 'blue' },
        { id: 'hours', icon: Clock, label: 'Horários', desc: 'Abertura, fechamento e feriados', color: 'emerald' },
      ]
    },
    {
      title: 'Sistema e Segurança',
      items: [
        { id: 'team', icon: Users, label: 'Gestão de Equipe', desc: 'Cargos, permissões e acessos', color: 'purple' },
        { id: 'security', icon: ShieldCheck, label: 'Segurança', desc: 'Autenticação e logs de atividade', color: 'red' },
        { id: 'db', icon: Database, label: 'Banco de Dados', desc: 'Sincronização em nuvem e backups', color: 'amber' },
      ]
    },
    {
      title: 'Preferências',
      items: [
        { id: 'notifications', icon: Bell, label: 'Notificações', desc: 'Alertas de pedidos e estoque baixo', color: 'pink', active: showNotificationDetails },
        { id: 'interface', icon: Smartphone, label: 'Interface', desc: 'Tema, cores e modo de exibição', color: 'cyan' },
      ]
    }
  ];

  const handleSavePix = () => {
    onUpdatePix?.(localPix);
    setShowPixDetails(false);
  };

  const toggleChannel = (channel: keyof typeof alertChannels) => {
    setAlertChannels(prev => ({ ...prev, [channel]: !prev[channel] }));
  };

  return (
    <main className="px-6 md:px-10 max-w-4xl mx-auto flex flex-col gap-8 pb-32">
      {/* Header */}
      <section className="mt-8">
        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Configurações</h1>
        <p className="text-slate-400 font-medium">Ajuste os parâmetros operacionais do sistema.</p>
      </section>

      {/* Profile Summary */}
      <div className="glass-card p-6 flex items-center gap-6 border-white/10 bg-indigo-500/5">
        <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center text-white text-3xl font-black italic shadow-xl">
          A
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-white tracking-tight">Amanhecer Amazônico</h2>
          <p className="text-slate-400 text-sm">Unidade: Manaus - Centro Histórico</p>
          <div className="flex gap-2 mt-3">
             <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-black uppercase tracking-widest">Plano Profissional</span>
             <span className="px-3 py-1 bg-white/5 text-slate-400 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest">v2.4.0</span>
          </div>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="flex flex-col gap-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] mb-6 ml-1">{section.title}</h3>
            <div className="grid grid-cols-1 gap-4">
              {section.items.map((item) => (
                <div key={item.id} className="flex flex-col gap-4">
                  <button 
                    onClick={() => {
                      if (item.id === 'notifications') setShowNotificationDetails(!showNotificationDetails);
                      if (item.id === 'pix') setShowPixDetails(!showPixDetails);
                    }}
                    className={`glass-card p-5 border-white/5 hover:border-white/20 hover:bg-white/5 transition-all text-left flex items-center gap-5 group ${item.active ? 'bg-white/5 border-white/20' : ''}`}
                  >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border border-white/5 transition-all group-hover:scale-110 ${
                      item.color === 'indigo' ? 'bg-indigo-500/10 text-indigo-400' :
                      item.color === 'blue' ? 'bg-blue-500/10 text-blue-400' :
                      item.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' :
                      item.color === 'purple' ? 'bg-purple-500/10 text-purple-400' :
                      item.color === 'red' ? 'bg-red-500/10 text-red-400' :
                      item.color === 'amber' ? 'bg-amber-500/10 text-amber-400' :
                      item.color === 'pink' ? 'bg-pink-500/10 text-pink-400' :
                      item.color === 'cyan' ? 'bg-cyan-500/10 text-cyan-400' :
                      'bg-slate-500/10 text-slate-400'
                    }`}>
                      <item.icon size={22} />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-bold text-base tracking-tight">{item.label}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{item.desc}</p>
                    </div>
                    <motion.div
                      animate={{ rotate: item.active ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronRight size={20} className="text-slate-700 group-hover:text-indigo-400 transition-colors" />
                    </motion.div>
                  </button>

                  {/* Pix Details Expanded */}
                  <AnimatePresence>
                    {item.id === 'pix' && showPixDetails && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col gap-6 -mt-2 mx-2"
                      >
                        <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl flex gap-4 items-start">
                          <Lock size={18} className="text-amber-400 mt-1 flex-shrink-0" />
                          <p className="text-[10px] text-amber-200/70 font-medium leading-relaxed">
                            Dados sensíveis de recebimento. Certifique-se de que a chave e os dados do beneficiário estão corretos para evitar falhas no checkout.
                          </p>
                        </div>

                        <div className="space-y-5">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Chave Pix</label>
                            <div className="relative">
                              <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                              <input 
                                type="text"
                                placeholder="CPF, CNPJ, Email, Telefone ou Aleatória"
                                value={localPix.key}
                                onChange={(e) => setLocalPix(prev => ({ ...prev, key: e.target.value }))}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nome do Beneficiário</label>
                            <div className="relative">
                              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                              <input 
                                type="text"
                                placeholder="Nome Completo ou Razão Social"
                                value={localPix.merchantName}
                                onChange={(e) => setLocalPix(prev => ({ ...prev, merchantName: e.target.value }))}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Cidade</label>
                            <div className="relative">
                              <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                              <input 
                                type="text"
                                placeholder="Ex: Manaus"
                                value={localPix.merchantCity}
                                onChange={(e) => setLocalPix(prev => ({ ...prev, merchantCity: e.target.value }))}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                              />
                            </div>
                          </div>
                        </div>

                        <button 
                          onClick={handleSavePix}
                          className="w-full py-3.5 bg-indigo-500 text-white font-black text-[10px] uppercase tracking-widest rounded-xl shadow-lg shadow-indigo-900/40 active:scale-95 transition-all"
                        >
                          Salvar Configurações de Recebimento
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Notification Details Expanded */}
                  <AnimatePresence>
                    {item.id === 'notifications' && showNotificationDetails && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col gap-8 -mt-2 mx-2"
                      >
                        {/* Alert Toggle */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-pink-500/10 rounded-lg text-pink-400">
                              <AlertTriangle size={18} />
                            </div>
                            <div>
                              <p className="text-white font-bold text-sm">Alertas de Estoque Baixo</p>
                              <p className="text-slate-500 text-[10px]">Notificar quando itens atingirem o limite</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => setStockAlerts(!stockAlerts)}
                            className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${stockAlerts ? 'bg-pink-500' : 'bg-slate-700'}`}
                          >
                            <motion.div 
                              animate={{ x: stockAlerts ? 26 : 2 }}
                              className="w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm" 
                            />
                          </button>
                        </div>

                        {/* Threshold Slider */}
                        <div className={`space-y-4 transition-opacity ${stockAlerts ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                          <div className="flex justify-between items-center">
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Limite de Alerta</p>
                            <span className="text-pink-400 font-bold">{threshold}% de estoque</span>
                          </div>
                          <input 
                            type="range" 
                            min="5" 
                            max="50" 
                            step="5"
                            value={threshold}
                            onChange={(e) => setThreshold(parseInt(e.target.value))}
                            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-500"
                          />
                          <div className="flex justify-between text-[8px] text-slate-600 font-black uppercase tracking-tighter">
                            <span>Crítico (5%)</span>
                            <span>Moderado (25%)</span>
                            <span>Alto (50%)</span>
                          </div>
                        </div>

                        {/* Channels */}
                        <div className={`space-y-4 transition-opacity ${stockAlerts ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Canais de Envio</p>
                          <div className="grid grid-cols-3 gap-3">
                            <button 
                              onClick={() => toggleChannel('push')}
                              className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${alertChannels.push ? 'bg-pink-500/20 border-pink-500/50 text-white' : 'bg-white/5 border-white/5 text-slate-500'}`}
                            >
                              <Smartphone size={16} />
                              <span className="text-[10px] font-bold">Push</span>
                            </button>
                            <button 
                              onClick={() => toggleChannel('email')}
                              className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${alertChannels.email ? 'bg-pink-500/20 border-pink-500/50 text-white' : 'bg-white/5 border-white/5 text-slate-500'}`}
                            >
                              <Mail size={16} />
                              <span className="text-[10px] font-bold">E-mail</span>
                            </button>
                            <button 
                              onClick={() => toggleChannel('sms')}
                              className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${alertChannels.sms ? 'bg-pink-500/20 border-pink-500/50 text-white' : 'bg-white/5 border-white/5 text-slate-500'}`}
                            >
                              <MessageCircle size={16} />
                              <span className="text-[10px] font-bold">WhatsApp</span>
                            </button>
                          </div>
                        </div>

                        <button className="w-full py-3 bg-pink-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-pink-900/20 active:scale-95 transition-all">
                          Salvar Preferências
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Log Out */}
      <button className="w-full py-5 bg-red-500/5 border border-red-500/20 rounded-2xl text-red-400 font-bold text-sm tracking-widest uppercase hover:bg-red-500/10 transition-colors active:scale-95 duration-150 mt-4 mb-20">
        Sair do Sistema
      </button>
    </main>
  );
}
