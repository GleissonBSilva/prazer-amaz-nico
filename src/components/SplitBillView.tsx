import React, { useState, useMemo } from 'react';
import { AppView, DetailedTable, PixConfig, TableOrderItem } from '../types';
import { 
  Users, 
  ChevronLeft, 
  UserPlus,
  X,
  Plus,
  Minus,
  CheckCircle2,
  AlertCircle,
  Receipt
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ParticipantAssignment {
  itemId: string;
  quantity: number;
}

interface Participant {
  id: string;
  name: string;
  assignments: ParticipantAssignment[];
}

interface SplitBillViewProps {
  onNavigate: (view: AppView) => void;
  table: DetailedTable;
  pixConfig?: PixConfig;
  onCheckoutPortion: (amount: number, name: string) => void;
}

export default function SplitBillView({ onNavigate, table, pixConfig, onCheckoutPortion }: SplitBillViewProps) {
  const [participants, setParticipants] = useState<Participant[]>([
    { id: '1', name: 'Participante 1', assignments: [] }
  ]);
  const [activeParticipantId, setActiveParticipantId] = useState<string>('1');

  const addParticipant = () => {
    const newId = (participants.length + 1).toString();
    setParticipants([...participants, { id: newId, name: `Participante ${newId}`, assignments: [] }]);
    setActiveParticipantId(newId);
  };

  const removeParticipant = (id: string) => {
    if (participants.length <= 1) return;
    setParticipants(participants.filter(p => p.id !== id));
    if (activeParticipantId === id) {
      setActiveParticipantId(participants[0].id);
    }
  };

  const getItemAssignment = (itemId: string) => {
    return participants.reduce((total, p) => {
      const assignment = p.assignments.find(a => a.itemId === itemId);
      return total + (assignment?.quantity || 0);
    }, 0);
  };

  const assignItem = (itemId: string, delta: number) => {
    const tableItem = table.orders.find(o => o.id === itemId);
    if (!tableItem) return;

    const currentlyAssigned = getItemAssignment(itemId);
    if (delta > 0 && currentlyAssigned >= tableItem.quantity) return;

    setParticipants(prev => prev.map(p => {
      if (p.id === activeParticipantId) {
        const existing = p.assignments.find(a => a.itemId === itemId);
        let newAssignments;
        
        if (existing) {
          const newQty = Math.max(0, existing.quantity + delta);
          if (newQty === 0) {
            newAssignments = p.assignments.filter(a => a.itemId !== itemId);
          } else {
            newAssignments = p.assignments.map(a => a.itemId === itemId ? { ...a, quantity: newQty } : a);
          }
        } else if (delta > 0) {
          newAssignments = [...p.assignments, { itemId, quantity: 1 }];
        } else {
          newAssignments = p.assignments;
        }

        return { ...p, assignments: newAssignments };
      }
      return p;
    }));
  };

  const calculateParticipantTotal = (participant: Participant) => {
    const subtotal = participant.assignments.reduce((sum, a) => {
      const item = table.orders.find(o => o.id === a.itemId);
      return sum + (item ? item.price * a.quantity : 0);
    }, 0);
    return subtotal * 1.1; // Total with 10% service
  };

  const activeParticipant = participants.find(p => p.id === activeParticipantId);
  const totalBill = table.orders.reduce((sum, i) => sum + i.price * i.quantity, 0) * 1.1;
  const assignedTotal = participants.reduce((sum, p) => sum + calculateParticipantTotal(p), 0);
  const isFullyAssigned = Math.abs(totalBill - assignedTotal) < 0.1;

  return (
    <main className="px-4 md:px-10 py-8 max-w-5xl mx-auto w-full pb-32">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-6">
        <button 
          onClick={() => onNavigate(AppView.TABLE_DETAILS)}
          className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="flex justify-between items-end">
          <div>
            <div className="flex items-center gap-3 text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2">
              <Users size={14} /> Fluxo de Divisão por Itens
            </div>
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Mesa {table.number}</h1>
            <p className="text-slate-500 font-medium text-xs">Atribua itens aos participantes para fechar contas individuais.</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total da Mesa</p>
            <p className="text-2xl font-black text-white italic tracking-tighter">
              R$ {totalBill.toFixed(2).replace('.', ',')}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Participant Selection */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Participantes</h3>
            <button 
              onClick={addParticipant}
              className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all"
            >
              <UserPlus size={16} />
            </button>
          </div>

          <div className="space-y-2">
            {participants.map((p) => {
              const pTotal = calculateParticipantTotal(p);
              const isActive = activeParticipantId === p.id;
              
              return (
                <div 
                  key={p.id}
                  onClick={() => setActiveParticipantId(p.id)}
                  className={`relative p-4 rounded-2xl border transition-all cursor-pointer overflow-hidden ${
                    isActive 
                      ? 'bg-indigo-500/10 border-indigo-500/50' 
                      : 'bg-white/5 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-[10px] ${
                        isActive ? 'bg-indigo-500 text-white' : 'bg-white/10 text-slate-500'
                      }`}>
                        {p.id}
                      </div>
                      <input 
                        defaultValue={p.name}
                        onBlur={(e) => {
                          const newName = e.target.value;
                          setParticipants(prev => prev.map(pt => pt.id === p.id ? { ...pt, name: newName } : pt));
                        }}
                        className="bg-transparent border-none text-white font-bold text-sm focus:ring-0 p-0 w-24"
                      />
                    </div>
                    {participants.length > 1 && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); removeParticipant(p.id); }}
                        className="text-slate-600 hover:text-white transition-colors"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[10px]">
                    <span className="text-slate-500 italic">{p.assignments.length} itens atribuídos</span>
                    <span className={`font-black tracking-tight ${pTotal > 0 ? 'text-emerald-400' : 'text-slate-600'}`}>
                      R$ {pTotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  {isActive && (
                    <motion.div 
                      layoutId="active-marker"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Item Assignment */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="glass-card border-white/5 bg-white/2 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-widest">
                  Atribuindo p/ {activeParticipant?.name}
                </h3>
                <p className="text-[10px] text-slate-500 font-medium">Toque nos itens para adicionar a esta pessoa</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Total Pessoa</p>
                <p className="text-2xl font-black text-white italic">
                  R$ {calculateParticipantTotal(activeParticipant!).toFixed(2).replace('.', ',')}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {table.orders.map((item) => {
                const totalAssigned = getItemAssignment(item.id);
                const pAssignment = activeParticipant?.assignments.find(a => a.itemId === item.id)?.quantity || 0;
                const remaining = item.quantity - totalAssigned;
                
                return (
                  <div 
                    key={item.id}
                    className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${
                        remaining > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/10 text-slate-600'
                      }`}>
                        {remaining}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{item.name}</h4>
                        {item.selectedAddons && item.selectedAddons.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {item.selectedAddons.map(a => (
                              <span key={a.id} className="text-[7px] font-black uppercase text-indigo-400 bg-indigo-500/5 px-1 py-0.5 rounded border border-indigo-500/10">
                                + {a.name}
                              </span>
                            ))}
                          </div>
                        )}
                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1">
                          R$ {item.price.toFixed(2).replace('.', ',')} | Atribuído: {totalAssigned}/{item.quantity}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => assignItem(item.id, -1)}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                          pAssignment > 0 ? 'bg-white/10 text-white hover:bg-red-500/20 hover:text-red-400' : 'opacity-20 cursor-not-allowed text-slate-500'
                        }`}
                      >
                        <Minus size={16} />
                      </button>
                      <span className={`text-base font-black italic min-w-[2ch] text-center ${pAssignment > 0 ? 'text-white' : 'text-slate-600'}`}>
                        {pAssignment}
                      </span>
                      <button 
                        onClick={() => assignItem(item.id, 1)}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                          remaining > 0 ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-white' : 'opacity-20 cursor-not-allowed text-slate-500'
                        }`}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Footer */}
          <div className="glass-card border-indigo-500/20 bg-indigo-500/5 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {isFullyAssigned ? (
                <div className="flex items-center gap-2 text-emerald-400 animate-pulse">
                  <CheckCircle2 size={24} />
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest">Toda a mesa atribuída</p>
                    <p className="text-[10px] font-medium opacity-60">Pronto para fechar as contas individuais</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-amber-500">
                  <AlertCircle size={24} />
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest">Itens Pendentes</p>
                    <p className="text-[10px] font-medium opacity-60">Faltam R$ {(totalBill - assignedTotal).toFixed(2).replace('.', ',')} p/ completar</p>
                  </div>
                </div>
              )}
            </div>

            <button 
              disabled={calculateParticipantTotal(activeParticipant!) <= 0}
              onClick={() => onCheckoutPortion(calculateParticipantTotal(activeParticipant!), activeParticipant!.name)}
              className="px-8 py-4 bg-indigo-500 disabled:opacity-50 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-indigo-950/40 hover:bg-indigo-600 transition-all flex items-center gap-3 whitespace-nowrap"
            >
              <Receipt size={18} /> Pagar Conta de {activeParticipant?.name.split(' ')[0]}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
