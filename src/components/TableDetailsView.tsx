import React from 'react';
import { motion } from 'motion/react';
import { 
  ChevronLeft, 
  Trash2, 
  Plus, 
  CheckCircle2, 
  Receipt,
  Clock,
  User,
  Users,
  Utensils
} from 'lucide-react';
import { AppView, DetailedTable, TableOrderItem } from '../types';

interface TableDetailsViewProps {
  table: DetailedTable;
  onNavigate: (view: AppView) => void;
  onRemoveItem: (itemId: string) => void;
  onToggleDelivered: (itemId: string) => void;
  onCheckout: () => void;
  onSplitBill: () => void;
}

export default function TableDetailsView({
  table,
  onNavigate,
  onRemoveItem,
  onToggleDelivered,
  onCheckout,
  onSplitBill
}: TableDetailsViewProps) {
  const subtotal = table.orders.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;

  return (
    <main className="px-4 md:px-10 py-8 max-w-4xl mx-auto w-full pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigate(AppView.TABLE_MAP)}
            className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all active:scale-90"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter">Mesa {table.number}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className={`w-2 h-2 rounded-full ${
                table.status === 'disponivel' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 
                table.status === 'ocupada' ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' :
                'bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]'
              }`} />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{table.status}</span>
            </div>
          </div>
        </div>

        <button 
          onClick={() => onNavigate(AppView.MENU)}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-indigo-950/40 active:scale-95 transition-all"
        >
          <Plus size={18} /> Adicionar Itens
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Orders List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2 mb-2">
            <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest">Comanda da Mesa</h3>
            <span className="text-[10px] font-bold text-indigo-400">{table.orders.length} itens</span>
          </div>

          <div className="space-y-3">
            {table.orders.length === 0 ? (
              <div className="glass-card border-dashed border-white/10 p-12 text-center">
                <Utensils size={40} className="text-slate-700 mx-auto mb-4 opacity-50" />
                <p className="text-slate-500 font-bold text-sm leading-relaxed">
                  Esta mesa está vazia.<br/>
                  Adicione itens para começar a conta.
                </p>
              </div>
            ) : (
              table.orders.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-card border-white/5 p-4 flex items-center justify-between group overflow-hidden"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-black text-indigo-300">
                      {item.quantity}x
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold text-white transition-all ${item.isDelivered ? 'opacity-40 line-through' : ''}`}>
                        {item.name}
                      </h4>
                      {item.selectedAddons && item.selectedAddons.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {item.selectedAddons.map(a => (
                            <span key={a.id} className="text-[8px] font-black uppercase text-indigo-400 bg-indigo-500/5 px-1.5 py-0.5 rounded border border-indigo-500/10">
                              + {a.name}
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="text-[10px] font-medium text-slate-500 tracking-tight mt-1">
                        R$ {item.price.toFixed(2).replace('.', ',')} cada
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => onToggleDelivered(item.id)}
                      className={`p-2.5 rounded-xl border transition-all ${
                        item.isDelivered 
                          ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' 
                          : 'bg-white/5 border-white/10 text-slate-600 hover:text-white'
                      }`}
                      title={item.isDelivered ? "Marcar como não entregue" : "Marcar como entregue"}
                    >
                      <CheckCircle2 size={18} />
                    </button>
                    {!item.isDelivered && (
                      <button 
                        onClick={() => onRemoveItem(item.id)}
                        className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-600 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/30 transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Totals & Actions */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card border-white/10 p-6 flex flex-col gap-6 sticky top-24">
            <div>
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Resumo da Conta</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="text-white font-bold tracking-tight">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Taxa de Serviço (10%)</span>
                  <span className="text-indigo-400 font-bold tracking-tight">R$ {serviceFee.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="h-px bg-white/5 my-2" />
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest pb-1">Total Geral</span>
                  <span className="text-3xl font-black text-secondary-accent tracking-tighter italic">
                    R$ {total.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>
            </div>

            <button 
              disabled={table.orders.length === 0}
              onClick={onCheckout}
              className="w-full py-4 bg-indigo-500 disabled:opacity-40 disabled:grayscale text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-950/40 hover:bg-indigo-600 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Receipt size={18} /> Finalizar Mesa
            </button>

            <button 
              disabled={table.orders.length === 0}
              onClick={onSplitBill}
              className="w-full py-4 bg-white/5 border border-white/10 disabled:opacity-40 text-slate-300 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Users size={18} /> Dividir Conta
            </button>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 px-4 py-3 bg-white/5 rounded-xl text-[10px] text-slate-500 font-medium">
                <Clock size={14} className="text-indigo-400" />
                <span>Aberta há {table.status === 'ocupada' ? '45 min' : '0 min'}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-3 bg-white/5 rounded-xl text-[10px] text-slate-500 font-medium">
                <User size={14} className="text-indigo-400" />
                <span>Atendido por Lucas M.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
