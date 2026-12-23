import React from 'react';
import { AppView, Order } from '../types';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  ShoppingBag, 
  ArrowUpRight, 
  ArrowDownRight, 
  Calendar,
  Download,
  BarChart3,
  PieChart as PieChartIcon,
  CreditCard,
  UserPlus,
  Package,
  CheckCircle,
  QrCode
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Cell,
  Pie
} from 'recharts';

interface ManagementViewProps {
  onNavigate: (view: AppView) => void;
  orders: Order[];
}

const salesData = [
  { name: '08:00', sales: 1200 },
  { name: '10:00', sales: 2100 },
  { name: '12:00', sales: 4500 },
  { name: '14:00', sales: 3200 },
  { name: '16:00', sales: 1800 },
  { name: '18:00', sales: 2800 },
  { name: '20:00', sales: 5200 },
];

const categoryData = [
  { name: 'Cafés', value: 400 },
  { name: 'Tapiocas', value: 300 },
  { name: 'Sucos', value: 300 },
  { name: 'Doces', value: 200 },
];

const COLORS = ['#6366f1', '#3b82f6', '#8b5cf6', '#ec4899'];

export default function ManagementView({ onNavigate, orders }: ManagementViewProps) {
  return (
    <main className="px-6 md:px-10 max-w-7xl mx-auto flex flex-col gap-8 pb-32">
      {/* Header */}
      <section className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight">Escritório de Gestão</h1>
          <p className="text-slate-400 font-medium">Análise financeira e operacional do Amanhecer Amazônico.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white/5 text-slate-300 px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 border border-white/10 hover:bg-white/10 transition-colors">
            <Calendar size={18} /> Período: Hoje
          </button>
          <button className="bg-primary-accent text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-xl shadow-indigo-900/40 hover:bg-indigo-600 transition-all active:scale-95">
            <Download size={18} /> Exportar Relatório
          </button>
        </div>
      </section>

      {/* Financial KPIs */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPIItem 
          icon={DollarSign} 
          label="Faturamento Total" 
          value="R$ 12.450,80" 
          change="+12.5%" 
          positive={true} 
          color="indigo" 
        />
        <KPIItem 
          icon={ShoppingBag} 
          label="Total de Pedidos" 
          value="156" 
          change="+8.2%" 
          positive={true} 
          color="blue" 
        />
        <KPIItem 
          icon={Users} 
          label="Novos Clientes" 
          value="42" 
          change="-2.4%" 
          positive={false} 
          color="purple" 
        />
        <KPIItem 
          icon={TrendingUp} 
          label="Ticket Médio" 
          value="R$ 79,80" 
          change="+5.1%" 
          positive={true} 
          color="emerald" 
        />
      </section>

      {/* Charts Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 glass-card border-white/10 p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <BarChart3 size={20} className="text-primary-accent" /> Fluxo de Vendas (Hoje)
            </h3>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-primary-accent" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Vendas em R$</span>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(value) => `R$${value}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0f172a', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#6366f1' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="glass-card border-white/10 p-8 flex flex-col">
          <h3 className="text-xl font-bold text-white tracking-tight mb-8 flex items-center gap-2">
            <PieChartIcon size={20} className="text-secondary-accent" /> Categorias Populares
          </h3>
          <div className="flex-1 flex flex-col justify-center items-center">
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-8 space-y-3 w-full">
              {categoryData.map((item, index) => (
                <div key={item.name} className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                    <span className="text-sm font-bold text-slate-300">{item.name}</span>
                  </div>
                  <span className="text-xs font-black text-white">{((item.value / 1200) * 100).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Productivity Report Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 glass-card border-white/10 p-8 flex flex-col gap-6">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight mb-2 flex items-center gap-2">
              <CheckCircle size={20} className="text-emerald-400" /> Performance Diária
            </h3>
            <p className="text-xs text-slate-500 font-medium tracking-tight">Monitoramento de eficiência de entrega.</p>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 border border-white/5 p-5 rounded-2xl">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Entregas Realizadas</p>
              <div className="flex items-end gap-3">
                <span className="text-3xl font-black text-white leading-none">
                  {orders.reduce((sum, o) => sum + (o.items?.filter(i => i.status === 'entregue').length || 0), 0)}
                </span>
                <span className="text-[10px] font-bold text-emerald-400 mb-1">Itens totais</span>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 p-5 rounded-2xl">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Tempo Médio de Entrega</p>
              <div className="flex items-end gap-3">
                <span className="text-3xl font-black text-white leading-none">
                  {(() => {
                    const deliveredItems = orders.flatMap(o => o.items.filter(i => i.status === 'entregue' && i.deliveredAt));
                    if (deliveredItems.length === 0) return '0';
                    const totalMinutes = deliveredItems.reduce((sum, item) => {
                      const order = orders.find(o => o.items.includes(item));
                      if (!order) return sum;
                      return sum + (new Date(item.deliveredAt!).getTime() - new Date(order.timestamp).getTime()) / 60000;
                    }, 0);
                    return Math.round(totalMinutes / deliveredItems.length);
                  })()}
                </span>
                <span className="text-[10px] font-bold text-indigo-400 mb-1">minutos</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 glass-card border-white/10 p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <Users size={20} className="text-indigo-400" /> Ranking de Produtividade (Garçons)
            </h3>
            <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/5">
              Tempo Real
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(() => {
              const deliveryByWaiter: Record<string, { count: number, name: string }> = {};
              orders.forEach(o => o.items.forEach(i => {
                if (i.status === 'entregue' && i.waiterId) {
                  if (!deliveryByWaiter[i.waiterId]) {
                    deliveryByWaiter[i.waiterId] = { count: 0, name: i.waiterId === 'garcom_01' ? 'Lucas Mendes' : (i.waiterId === 'garcom_02' ? 'Marina Silva' : i.waiterId) };
                  }
                  deliveryByWaiter[i.waiterId].count += i.quantity;
                }
              }));

              const sortedWaiters = Object.entries(deliveryByWaiter).sort((a, b) => b[1].count - a[1].count);
              
              if (sortedWaiters.length === 0) {
                return <p className="col-span-full py-10 text-center text-slate-600 font-bold text-sm italic">Nenhuma entrega registrada ainda.</p>;
              }

              return sortedWaiters.map(([id, data], idx) => (
                <div key={id} className="relative group">
                  <div className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl group-hover:border-indigo-500/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black italic border ${
                        idx === 0 ? 'bg-amber-500/20 text-amber-400 border-amber-500/20' : 'bg-white/5 text-slate-500 border-white/10'
                      }`}>
                        {idx + 1}º
                      </div>
                      <div>
                        <p className="text-white font-bold text-sm tracking-tight">{data.name}</p>
                        <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{id}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-white">{data.count}</p>
                      <p className="text-[9px] font-black text-indigo-400 uppercase tracking-tighter">Entregas</p>
                    </div>
                  </div>
                </div>
              ));
            })()}
          </div>
        </div>
      </section>

      {/* Productivity Report Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ... existing code ... */}
      </section>

      {/* Financial Configuration Section */}
      <section className="glass-card border-white/10 p-8 mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <QrCode size={20} className="text-emerald-400" /> Configuração Financeira (Pix)
            </h3>
            <p className="text-xs text-slate-500 font-medium mt-1">Dados sensíveis de recebimento para o checkout.</p>
          </div>
          <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-[9px] font-black text-amber-400 uppercase tracking-widest">
            Dados de Recebimento
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Chave Pix</label>
            <input 
              type="text"
              placeholder="CPF, CNPJ, Email ou Chave"
              defaultValue="gleisson1984@gmail.com"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 px-4 text-xs text-white focus:outline-none focus:border-indigo-500/50"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Titular da Conta</label>
            <input 
              type="text"
              placeholder="Nome Completo"
              defaultValue="Spartan3DPrint"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 px-4 text-xs text-white focus:outline-none focus:border-indigo-500/50"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Cidade (Merchant City)</label>
            <input 
              type="text"
              placeholder="Ex: Manaus"
              defaultValue="Manaus"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 px-4 text-xs text-white focus:outline-none focus:border-indigo-500/50"
            />
          </div>
          <div className="space-y-1.5 flex flex-col justify-end">
            <button className="w-full py-3.5 bg-indigo-500 text-white font-black text-[10px] uppercase tracking-widest rounded-xl shadow-lg shadow-indigo-900/40 active:scale-95 transition-all">
              Salvar Configurações
            </button>
          </div>
        </div>
      </section>

      {/* Staff & Operational Status */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card border-white/10 p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-white tracking-tight">Equipe em Turno (Pilar Amazônico)</h3>
            <button className="text-primary-accent text-xs font-black uppercase tracking-widest flex items-center gap-2">
              <UserPlus size={16} /> Escalar Equipe
            </button>
          </div>
          <div className="space-y-6">
            <StaffItem name="Marina Silva" role="Gerente de Turno" status="Online" active={true} sales={4200} />
            <StaffItem name="Lucas Mendes" role="Garçom Sênior" status="Atendendo" active={true} sales={2850} />
            <StaffItem name="Ana Costa" role="Cozinha Chef" status="Preparando" active={true} sales={0} />
            <StaffItem name="João Santos" role="Barista" status="Pausa" active={false} sales={1200} />
          </div>
        </div>

        <div className="glass-card border-white/10 p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight mb-8">Notificações Críticas</h3>
            <div className="space-y-4">
              <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-2xl flex gap-4">
                <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center text-red-400 shrink-0">
                  <Package size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Ruptura de Estoque: Açaí (Lote A)</p>
                  <p className="text-xs text-slate-500 mt-1">Estimativa de falta em 2 horas caso não reabasteça.</p>
                </div>
              </div>
              <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl flex gap-4">
                <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                  <CreditCard size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Conciliação Bancária Pendente</p>
                  <p className="text-xs text-slate-500 mt-1">45 transações aguardando verificação de checkout.</p>
                </div>
              </div>
            </div>
          </div>
          <button className="mt-8 w-full bg-white/5 text-white font-bold py-4 rounded-2xl border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center gap-3 active:scale-95">
             Abrir Portal de Suporte
          </button>
        </div>
      </section>
    </main>
  );
}

function KPIItem({ icon: Icon, label, value, change, positive, color }: any) {
  const colorMap: any = {
    indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 shadow-indigo-500/5',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-blue-500/5',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20 shadow-purple-500/5',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-emerald-500/5',
  };

  return (
    <div className={`glass-card p-6 border-white/10 group hover:border-white/20 transition-all relative overflow-hidden`}>
      <div className="flex justify-between items-start mb-6">
        <div className={`p-3 rounded-2xl border ${colorMap[color]} group-hover:scale-110 transition-transform`}>
          <Icon size={24} />
        </div>
        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${positive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </div>
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">{label}</p>
        <p className="text-2xl font-black text-white tracking-tighter">{value}</p>
      </div>
    </div>
  );
}

function StaffItem({ name, role, status, active, sales }: any) {
  return (
    <div className="flex items-center justify-between group">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent" />
          <span className="text-white font-black text-xl italic relative z-10">{name.charAt(0)}</span>
          <div className={`absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full border-2 border-slate-900 ${active ? 'bg-emerald-500' : 'bg-slate-700'}`} />
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">{role}</p>
          <p className="text-white font-bold text-base tracking-tight">{name}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${active ? 'text-emerald-400' : 'text-slate-500'}`}>{status}</p>
        {sales > 0 && <p className="text-xs font-bold text-slate-400">R$ {sales.toLocaleString()}</p>}
      </div>
    </div>
  );
}
