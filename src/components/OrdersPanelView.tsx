import React, { useState } from 'react';
import { AppView, Order, ItemStatus } from '../types';
import { Filter, Plus, Clock, CookingPot, Receipt, CheckCircle, Navigation, XCircle, Truck, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OrdersPanelViewProps {
  onNavigate: (view: AppView) => void;
  orders: Order[];
  onUpdateItemStatus?: (orderId: string, itemIndex: number, newStatus: ItemStatus) => void;
  onCheckout?: (order: Order) => void;
}

export default function OrdersPanelView({ onNavigate, orders, onUpdateItemStatus, onCheckout }: OrdersPanelViewProps) {
  const [currentFilter, setCurrentFilter] = useState<string>('todos');

  const filterOptions = [
    { id: 'todos', label: 'Todos', icon: Filter },
    { id: 'recebido', label: 'Recebidos', icon: Receipt },
    { id: 'preparando', label: 'Cozinhando', icon: CookingPot },
    { id: 'pronto', label: 'Prontos', icon: CheckCircle },
    { id: 'entregue', label: 'Entregues', icon: Truck },
    { id: 'cancelado', label: 'Cancelados', icon: XCircle },
  ];

  const displayOrders = currentFilter === 'todos' 
    ? orders 
    : orders.filter(order => order.status === currentFilter);

  return (
    <main className="px-4 md:px-10 py-8 max-w-7xl mx-auto w-full pb-32">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Gestão de Pedidos</h1>
          <p className="text-slate-400 font-medium tracking-wide">Controle em tempo real da cozinha e salão.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => onNavigate(AppView.MENU)}
            className="bg-primary-accent text-white px-8 py-3.5 rounded-2xl font-bold text-sm flex items-center gap-2 shadow-2xl shadow-indigo-900/50 hover:bg-indigo-600 transition-all active:scale-95 duration-150"
          >
            <Plus size={18} /> Novo Pedido
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mb-10 overflow-x-auto no-scrollbar -mx-4 px-4">
        <div className="flex gap-3 min-w-max pb-2">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setCurrentFilter(opt.id)}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border ${
                currentFilter === opt.id 
                  ? 'bg-indigo-500/20 text-white border-indigo-500/50 shadow-lg shadow-indigo-500/10' 
                  : 'bg-white/5 text-slate-500 border-white/5 hover:bg-white/10'
              }`}
            >
              <opt.icon size={16} />
              {opt.label}
              {opt.id !== 'todos' && (
                <span className={`ml-1 px-1.5 py-0.5 rounded-md text-[8px] ${
                  currentFilter === opt.id ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-600'
                }`}>
                  {orders.filter(o => o.status === opt.id).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayOrders.length > 0 ? displayOrders.map((order, i) => (
          <motion.div 
            key={order.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-6 flex flex-col gap-6 border-white/10 group hover:border-indigo-500/30 transition-all"
          >
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl font-black text-white tracking-tighter">{order.tableNumber ? `Mesa ${order.tableNumber}` : 'Balcão'}</span>
                </div>
                <div className="text-[10px] text-slate-500 flex items-center gap-1.5 font-black uppercase tracking-widest">
                  <span className="text-indigo-400">{order.id}</span>
                  <span className="opacity-20">•</span>
                  <Clock size={12} /> {Math.floor((Date.now() - new Date(order.timestamp).getTime()) / 60000)}m atrás
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-[9px] uppercase font-black tracking-widest flex items-center gap-1.5 border shadow-sm ${
                order.status === 'preparando' ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20' :
                order.status === 'recebido' ? 'bg-blue-500/10 text-blue-300 border-blue-500/20' :
                'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
              }`}>
                {order.status === 'preparando' ? <CookingPot size={12} /> : 
                 order.status === 'recebido' ? <Receipt size={12} /> : 
                 <CheckCircle size={12} />}
                {order.status}
              </span>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
              <ul className="space-y-4">
                {order.items.map((item, j) => (
                  <li key={j} className={`flex justify-between items-center transition-all duration-500 ${item.status === 'entregue' ? 'opacity-50' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[10px] font-black text-indigo-300">{item.quantity}x</span>
                      <span className={`text-sm font-bold text-slate-300 leading-tight transition-all duration-500 ${item.status === 'entregue' ? 'line-through text-slate-500 scale-95 origin-left' : ''}`}>
                        {item.product.name}
                      </span>
                    </div>
                    
                    <button 
                      onClick={() => onUpdateItemStatus?.(order.id, j, item.status === 'entregue' ? 'preparo' : 'entregue')}
                      className="relative min-w-[100px] h-9 flex items-center justify-center transition-all duration-300"
                    >
                      <AnimatePresence mode="wait">
                        {item.status === 'entregue' ? (
                          <motion.div
                            key="entregue"
                            initial={{ scale: 0.5, opacity: 0, rotate: -45 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            exit={{ scale: 0.5, opacity: 0, rotate: 45 }}
                            className="text-emerald-500 flex items-center gap-1 font-bold text-[10px] uppercase tracking-widest relative"
                          >
                            <CheckCircle2 size={20} />
                            Entregue
                            {/* Confetti Burst Particles */}
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                              transition={{ duration: 0.5 }}
                              className="absolute inset-0 z-[-1] pointer-events-none"
                            >
                              {[...Array(6)].map((_, idx) => (
                                <motion.div
                                  key={idx}
                                  initial={{ x: 0, y: 0 }}
                                  animate={{ 
                                    x: (Math.random() - 0.5) * 60, 
                                    y: (Math.random() - 0.5) * 60,
                                    rotate: Math.random() * 360
                                  }}
                                  className="absolute w-1 h-1 bg-emerald-500 rounded-full"
                                />
                              ))}
                            </motion.div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="preparo"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] hover:bg-amber-500/20 transition-all active:scale-95 shadow-lg shadow-amber-950/20"
                          >
                            Em preparo
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between gap-4">
              <div className="flex-1">
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Total do Pedido</p>
                <p className="text-lg font-black text-secondary-accent">R$ {order.total.toFixed(2).replace('.', ',')}</p>
              </div>
              
              <button 
                onClick={() => onCheckout?.(order)}
                className="flex items-center gap-2 px-4 py-2.5 bg-indigo-500 text-white rounded-xl font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-950/20 active:scale-95 transition-all"
              >
                <Receipt size={14} /> Fechar Mesa
              </button>

              <button className="p-3 bg-white/5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all active:scale-90">
                <Navigation size={20} />
              </button>
            </div>
          </motion.div>
        )) : (
          <div className="col-span-full py-32 text-center">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
              <Receipt size={32} className="text-slate-700" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Nenhum pedido encontrado</h3>
            <p className="text-slate-500 font-medium">Não há pedidos com o status "{filterOptions.find(o => o.id === currentFilter)?.label}" no momento.</p>
          </div>
        )}
      </div>
    </main>
  );
}
