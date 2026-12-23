import { AppView, DetailedTable } from '../types';
import { Users, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface TableMapViewProps {
  onNavigate: (view: AppView) => void;
  onSelectTable: (tableId: string) => void;
  tables: DetailedTable[];
}

export default function TableMapView({ onNavigate, onSelectTable, tables }: TableMapViewProps) {
  return (
    <main className="max-w-7xl mx-auto px-6 md:px-10 py-8 pb-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div>
          <h2 className="text-4xl font-bold text-white tracking-tight mb-2">Mapa de Mesas</h2>
          <p className="text-slate-400 font-medium">Gestão de ocupação em tempo real.</p>
        </div>
        <div className="flex gap-3 bg-white/5 p-1.5 rounded-2xl border border-white/10">
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
            <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Livre</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 rounded-xl border border-red-500/20">
            <div className="w-2 h-2 rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.5)]" />
            <span className="text-[10px] font-black text-red-400 uppercase tracking-widest">Ocupada</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {tables.map((table) => {
          const tableTotal = table.orders.reduce((sum, item) => sum + item.price * item.quantity, 0);
          
          return (
            <motion.div
              key={table.id}
              whileHover={{ y: -5 }}
              onClick={() => onSelectTable(table.id)}
              className={`glass-card p-6 flex flex-col items-center justify-center gap-4 cursor-pointer relative group transition-all duration-300 ${
                table.status === 'ocupada' 
                  ? 'border-red-500/20 bg-red-500/5' 
                  : 'border-white/10 hover:border-emerald-500/30'
              }`}
            >
              {/* Partial Total Badge */}
              {table.status === 'ocupada' && tableTotal > 0 && (
                <div className="absolute top-[-10px] right-[-10px] bg-red-500 text-white font-black text-[9px] px-2 py-1 rounded-lg shadow-xl shadow-red-950/40 z-10">
                  R$ {tableTotal.toFixed(0)}
                </div>
              )}

              {/* Status Indicator */}
              <div className={`absolute top-4 right-4 w-2 h-2 rounded-full ${
                table.status === 'ocupada' ? 'bg-red-400 animate-pulse' : 'bg-emerald-400'
              }`} />

              <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center transition-all duration-300 ${
                table.status === 'ocupada' 
                  ? 'bg-red-500/20 text-red-300' 
                  : 'bg-indigo-500/10 text-indigo-300 group-hover:bg-indigo-500/20'
              }`}>
                <Users size={32} />
              </div>

              <div className="text-center">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Mesa</p>
                <h3 className="text-3xl font-black text-white tracking-tighter">{table.number}</h3>
              </div>

              <div className={`mt-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                table.status === 'ocupada'
                  ? 'bg-red-500/10 text-red-300 border-red-500/20'
                  : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
              }`}>
                {table.status === 'ocupada' ? 'Em Atendimento' : 'Disponível'}
              </div>
              
              {table.status === 'ocupada' && (
                <p className="text-[10px] text-slate-500 font-bold mt-2 flex items-center gap-1">
                  <Clock size={12} /> 45 min
                </p>
              )}
            </motion.div>
          );
        })}
      </div>
    </main>
  );
}
