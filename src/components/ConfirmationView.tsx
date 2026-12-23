import { AppView, Order } from '../types';
import { PartyPopper, Clock, MapPin, ChefHat } from 'lucide-react';
import { motion } from 'motion/react';

interface ConfirmationViewProps {
  onNavigate: (view: AppView) => void;
  latestOrder?: Order;
}

export default function ConfirmationView({ onNavigate, latestOrder }: ConfirmationViewProps) {
  if (!latestOrder) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <button onClick={() => onNavigate(AppView.HOME)} className="text-primary font-bold">Voltar ao Início</button>
      </div>
    );
  }

  return (
    <div className="bg-surface text-on-surface min-h-screen font-body-md relative overflow-x-hidden">
      {/* Ambient Background Texture */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-40 mix-blend-multiply" 
        style={{ 
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBkffSwG5sk62zNMsx2FcvXEKjpJxdG8hLamFwrhBap3Ohu7hxxiUSlxLIjY-YwfigTsKt461S7PY9S51RqzlOi7q4ch6nbhMfktql_FInTI6qAJbNmM_WDbvV3-8SONx4Jxdta0fF18qW39S1KCZ9x129_lxjn_YeuaYP_VM-iN_0c4mYpATC_gPWB27ACeHtPVW-gH4g3QgioqMZywGfbG3UsaYPKyf6TBldpDGCo6cLnrC7ib8e5D07x-owpsznmvUWhoP2-64AT')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 md:p-10">
        <div className="w-full max-w-lg mx-auto flex flex-col items-center text-center gap-8">
          {/* Celebration Icon */}
          <div className="relative w-32 h-32 flex items-center justify-center mb-4">
            <div className="absolute inset-0 bg-primary-fixed-dim rounded-full opacity-20 animate-pulse" />
            <div className="absolute inset-4 bg-primary-container rounded-full shadow-lg flex items-center justify-center">
              <PartyPopper size={64} className="text-secondary-fixed fill-current" />
            </div>
          </div>

          {/* Header Text */}
          <header className="flex flex-col gap-2">
            <h1 className="font-display-lg text-4xl font-bold text-primary">Seu Amanhecer está a caminho!</h1>
            <p className="font-body-lg text-lg text-on-surface-variant max-w-md mx-auto">
              Pedido confirmado com sucesso. Estamos preparando tudo com muito carinho e ingredientes frescos da nossa floresta.
            </p>
          </header>

          {/* Status Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-8 flex flex-col gap-8 mt-4 relative overflow-hidden"
          >
            <div className="flex items-center justify-between z-10 border-b border-white/10 pb-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-500/20 rounded-2xl border border-indigo-500/30">
                  <Clock className="text-indigo-300" size={24} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Preparo Estimado</span>
                  <span className="text-3xl font-bold text-white tracking-tight">25 - 35 min</span>
                </div>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-secondary-accent flex items-center justify-center shadow-lg shadow-blue-900/40">
                <ChefHat className="text-white" size={28} />
              </div>
            </div>

            <div className="flex flex-col text-left z-10 gap-4">
              <h3 className="text-xs uppercase tracking-widest font-bold text-slate-500">Resumo do Pedido {latestOrder.id}</h3>
              <ul className="flex flex-col gap-3">
                {latestOrder.items.map((item, i) => (
                  <li key={i} className="flex justify-between items-center">
                    <span className="text-sm text-slate-300 font-medium">{item.quantity}x {item.product.name}</span>
                    <span className="text-sm font-bold text-white italic">R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                  </li>
                ))}
                <li className="flex justify-between items-center mt-4 pt-6 border-t border-white/10">
                  <span className="text-xl font-bold text-white">Total</span>
                  <span className="text-2xl font-bold text-secondary-accent drop-shadow-lg">R$ {latestOrder.total.toFixed(2).replace('.', ',')}</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Actions */}
          <div className="w-full flex flex-col gap-4 mt-8">
            <button 
              onClick={() => onNavigate(AppView.ORDERS_PANEL)}
              className="w-full bg-primary text-secondary-fixed font-bold h-14 rounded-lg shadow-lg hover:bg-surface-tint transition-colors flex items-center justify-center gap-2 active:scale-95 duration-150"
            >
              <MapPin size={20} />
              Acompanhar Pedido
            </button>
            <button 
              onClick={() => onNavigate(AppView.HOME)}
              className="w-full bg-white/70 backdrop-blur-md border border-outline-variant text-primary font-bold h-14 rounded-lg hover:bg-surface-dim transition-colors flex items-center justify-center active:scale-95 duration-150"
            >
              Voltar ao Início
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
