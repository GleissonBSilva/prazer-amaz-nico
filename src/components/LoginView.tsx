import React, { useState } from 'react';
import { QrCode, User, Lock, EyeOff, Eye, ArrowRight, BookOpen, Shield, Utensils, ChefHat } from 'lucide-react';
import { motion } from 'motion/react';
import { UserRole } from '../types';

interface LoginViewProps {
  onLogin: (user: any) => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [showPin, setShowPin] = useState(false);
  const [method, setMethod] = useState<'pin' | 'qr'>('pin');
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ 
      name: selectedRole === 'admin' ? 'Marina' : selectedRole === 'waiter' ? 'Lucas' : 'Chef Ana', 
      role: selectedRole 
    });
  };

  return (
    <div className="bg-background min-h-screen w-full flex items-center justify-center relative overflow-hidden font-sans">
      {/* Mesh Gradients specifically for Login */}
      <div className="mesh-gradient top-[-20%] left-[-10%] w-[70%] h-[70%] bg-indigo-600/40" />
      <div className="mesh-gradient bottom-[-20%] right-[-10%] w-[80%] h-[80%] bg-blue-500/30 blur-[150px]" />

      {/* Main Content */}
      <main className="z-10 w-full max-w-md px-6 flex flex-col items-center">
        {/* Brand Area */}
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[28px] flex items-center justify-center shadow-2xl mb-6 transform hover:rotate-12 transition-transform duration-300">
            <span className="text-white font-black text-4xl italic">A</span>
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tighter mb-2">Portal Operacional</h1>
          <p className="text-slate-400 font-medium tracking-wide">Acesse o sistema do Amanhecer Amazônico</p>
        </div>

        {/* Login Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="w-full bg-white/5 backdrop-blur-3xl rounded-[40px] shadow-2xl relative overflow-hidden border border-white/10 p-8 md:p-10 transition-all hover:border-white/20"
        >
          {/* Top accent line */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-600 opacity-80" />

          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-1">Bem-vindo de volta</h3>
            <p className="text-xs text-slate-500 uppercase font-black tracking-[0.3em] mt-3">Identificação Necessária</p>
          </div>

          {/* Tabs */}
          <div className="flex bg-white/5 rounded-2xl p-1.5 mb-8 border border-white/5">
            <button 
              onClick={() => setMethod('pin')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${method === 'pin' ? 'bg-white/10 text-white shadow-lg border border-white/10' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <User size={18} />
              ID / PIN
            </button>
            <button 
              onClick={() => setMethod('qr')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${method === 'qr' ? 'bg-white/10 text-white shadow-lg border border-white/10' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <QrCode size={18} />
              QR BADGE
            </button>
          </div>

          {/* Role Selector */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            <button 
              type="button"
              onClick={() => setSelectedRole('admin')}
              className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${selectedRole === 'admin' ? 'bg-indigo-500/20 border-indigo-500/50 text-white' : 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-300'}`}
            >
              <Shield size={20} />
              <span className="text-[10px] font-black uppercase">Gerente</span>
            </button>
            <button 
              type="button"
              onClick={() => setSelectedRole('waiter')}
              className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${selectedRole === 'waiter' ? 'bg-blue-500/20 border-blue-500/50 text-white' : 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-300'}`}
            >
              <Utensils size={20} />
              <span className="text-[10px] font-black uppercase">Garçom</span>
            </button>
            <button 
              type="button"
              onClick={() => setSelectedRole('chef')}
              className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${selectedRole === 'chef' ? 'bg-purple-500/20 border-purple-500/50 text-white' : 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-300'}`}
            >
              <ChefHat size={20} />
              <span className="text-[10px] font-black uppercase">Cozinha</span>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-3">Colaborador</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={20} />
                <input 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all placeholder-slate-700 font-medium" 
                  placeholder="Seu ID Funcional" 
                  type="text" 
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-3">PIN de Segurança</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={20} />
                <input 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-white focus:outline-none focus:border-indigo-500/50 transition-all placeholder-slate-700 tracking-[0.6em]" 
                  placeholder="••••" 
                  type={showPin ? "text" : "password"} 
                  required
                />
                <button 
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                  onClick={() => setShowPin(!showPin)}
                  type="button"
                >
                  {showPin ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button 
              className="w-full bg-primary-accent text-white font-bold py-5 rounded-2xl shadow-xl shadow-indigo-900/40 hover:bg-indigo-600 transition-all active:scale-95 duration-150 transform flex items-center justify-center gap-3 mt-4"
              type="submit"
            >
              Entrar no Sistema
              <ArrowRight size={20} />
            </button>
          </form>
        </motion.div>

        {/* Footer */}
        <div className="mt-10 flex items-center justify-center gap-2 text-slate-500 bg-white/5 px-6 py-3 rounded-full border border-white/5">
          <BookOpen size={16} />
          <span className="text-[10px] font-black uppercase tracking-widest">Suporte: Ramal 911</span>
        </div>
      </main>
    </div>
  );
}
