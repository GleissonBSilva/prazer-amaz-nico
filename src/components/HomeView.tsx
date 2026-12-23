import { AppView, Product } from '../types';
import { 
  Users, 
  ClipboardList, 
  Package, 
  ChevronRight, 
  PlusCircle, 
  Clock, 
  TrendingUp, 
  AlertCircle,
  LayoutGrid,
  BarChart3,
  BookOpen
} from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
  addToCart: (product: Product) => void;
  selectedTable: string | null;
  currentUser?: any;
  products: Product[];
}

export default function HomeView({ onNavigate, addToCart, selectedTable, currentUser, products = [] }: HomeViewProps) {
  const highlights = (products || []).slice(0, 2);

  return (
    <main className="px-6 md:px-10 max-w-7xl mx-auto flex flex-col gap-8 pb-32">
      {/* Welcome Section */}
      <section className="mt-8">
        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight flex items-center gap-4">
          Operação
          {selectedTable && (
            <span className="text-sm bg-indigo-500/20 text-indigo-300 px-4 py-1 rounded-full border border-indigo-500/30 font-black uppercase tracking-widest">
              Atendendo Mesa {selectedTable}
            </span>
          )}
        </h1>
        <p className="text-slate-400 font-medium">Bom dia, {currentUser?.name || 'Colaborador'}. Equipe em campo: 4 ativos.</p>
      </section>

      {/* Operational Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card flex flex-col gap-2 border-white/10"
        >
          <div className="flex justify-between items-start">
            <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
              <Users className="text-emerald-400" size={24} />
            </div>
            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-1 rounded-md">80% Ocupado</span>
          </div>
          <div>
            <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">Mesas Ativas</h3>
            <p className="text-3xl font-bold text-white tracking-tight">12 / 15</p>
          </div>
          <button 
            onClick={() => onNavigate(AppView.TABLE_MAP)}
            className="mt-4 text-primary-accent text-sm font-bold flex items-center justify-between hover:translate-x-1 transition-transform"
          >
            Ver Mapa de Mesas <ChevronRight size={18} />
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card flex flex-col gap-2 border-white/10"
        >
          <div className="flex justify-between items-start">
            <div className="p-3 bg-primary-accent/10 rounded-2xl border border-primary-accent/20">
              <ClipboardList className="text-indigo-300" size={24} />
            </div>
            <span className="text-[10px] font-black text-indigo-300 uppercase tracking-widest bg-indigo-500/10 px-2 py-1 rounded-md">6 em Fila</span>
          </div>
          <div>
            <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">Pedidos em Preparo</h3>
            <p className="text-3xl font-bold text-white tracking-tight">08</p>
          </div>
          <button 
            onClick={() => onNavigate(AppView.ORDERS_PANEL)}
            className="mt-4 text-primary-accent text-sm font-bold flex items-center justify-between hover:translate-x-1 transition-transform"
          >
            Abrir Painel de Pedidos <ChevronRight size={18} />
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card flex flex-col gap-2 border-white/10"
        >
          <div className="flex justify-between items-start">
            <div className="p-3 bg-red-500/10 rounded-2xl border border-red-500/20">
              <Package className="text-red-400" size={24} />
            </div>
            <span className="text-[10px] font-black text-red-400 uppercase tracking-widest bg-red-500/10 px-2 py-1 rounded-md">Alerta Crítico</span>
          </div>
          <div>
            <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">Baixo Estoque</h3>
            <p className="text-3xl font-bold text-white tracking-tight">15 Itens</p>
          </div>
          <button 
            onClick={() => onNavigate(AppView.INVENTORY)}
            className="mt-4 text-primary-accent text-sm font-bold flex items-center justify-between hover:translate-x-1 transition-transform"
          >
            Gerenciar Inventário <ChevronRight size={18} />
          </button>
        </motion.div>
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="text-xl font-bold text-white mb-6 tracking-tight flex items-center gap-2">
          <TrendingUp size={20} className="text-secondary-accent" /> Ações Rápidas
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => onNavigate(AppView.MENU)}
            className="glass-card hover:bg-white/10 transition-colors flex flex-col items-center gap-3 p-6 text-center border-white/5 group active:scale-95 duration-150"
          >
            <PlusCircle size={32} className="text-primary-accent group-hover:scale-110 transition-transform" />
            <span className="font-bold text-white text-sm">Novo Pedido</span>
          </button>
          <button 
            onClick={() => onNavigate(AppView.QR_CODE)}
            className="glass-card hover:bg-white/10 transition-colors flex flex-col items-center gap-3 p-6 text-center border-white/5 group active:scale-95 duration-150"
          >
            <LayoutGrid size={32} className="text-indigo-400 group-hover:scale-110 transition-transform" />
            <span className="font-bold text-white text-sm">Gerar QR Mesa</span>
          </button>
          <button 
            onClick={() => onNavigate(AppView.MANAGEMENT)}
            className="glass-card hover:bg-white/10 transition-colors flex flex-col items-center gap-3 p-6 text-center border-white/5 group active:scale-95 duration-150"
          >
            <BarChart3 size={32} className="text-secondary-accent group-hover:scale-110 transition-transform" />
            <span className="font-bold text-white text-sm">Escritório</span>
          </button>
          <button 
            onClick={() => onNavigate(AppView.DIGITAL_MENU)}
            className="glass-card hover:bg-white/10 transition-colors flex flex-col items-center gap-3 p-6 text-center border-white/5 group active:scale-95 duration-150"
          >
            <BookOpen size={32} className="text-secondary-accent group-hover:scale-110 transition-transform" />
            <span className="font-bold text-white text-sm">Cardápio Digital</span>
          </button>
          <button 
            onClick={() => onNavigate(AppView.SPLIT_BILL)}
            className="glass-card hover:bg-white/10 transition-colors flex flex-col items-center gap-3 p-6 text-center border-white/5 group active:scale-95 duration-150"
          >
            <Users size={32} className="text-indigo-400 group-hover:scale-110 transition-transform" />
            <span className="font-bold text-white text-sm">Dividir Conta</span>
          </button>
          <button className="glass-card hover:bg-white/10 transition-colors flex flex-col items-center gap-3 p-6 text-center border-white/5 group active:scale-95 duration-150">
            <AlertCircle size={32} className="text-red-400 group-hover:scale-110 transition-transform" />
            <span className="font-bold text-white text-sm">Notificações</span>
          </button>
        </div>
      </section>

      {/* Menu Destaques */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white tracking-tight">Destaques da Cozinha</h2>
          <button onClick={() => onNavigate(AppView.MENU)} className="text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:underline">Cardápio Completo</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {highlights.map((product) => (
            <div key={product.id} className="glass-card p-4 flex gap-4 items-center border-white/10 group hover:border-white/20 transition-all">
              <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-white/5 bg-white/5">
                <img src={product.image} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500" alt={product.name} />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg mb-1 tracking-tight">{product.name}</h3>
                <p className="text-slate-400 text-xs line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-secondary-accent font-black text-lg">R$ {product.price.toFixed(2).replace('.', ',')}</span>
                  <button onClick={() => addToCart(product)} className="p-2.5 bg-primary-accent text-white rounded-xl shadow-lg shadow-indigo-900/40 active:scale-90 transition-transform">
                    <PlusCircle size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
