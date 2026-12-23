import { AppView, UserRole } from '../types';
import { Home, Users, UtensilsCrossed, ReceiptText, Box, BarChart3 } from 'lucide-react';

interface BottomNavBarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  role?: UserRole;
}

export default function BottomNavBar({ currentView, onNavigate, role = 'admin' }: BottomNavBarProps) {
  const allItems = [
    { view: AppView.HOME, label: 'Início', icon: Home, roles: ['admin', 'waiter', 'chef'] },
    { view: AppView.TABLE_MAP, label: 'Mesas', icon: Users, roles: ['admin', 'waiter'] },
    { view: AppView.MENU, label: 'Novo Pedido', icon: UtensilsCrossed, roles: ['admin', 'waiter'] },
    { view: AppView.ORDERS_PANEL, label: 'Pedidos', icon: ReceiptText, roles: ['admin', 'chef', 'waiter'] },
    { view: AppView.INVENTORY, label: 'Estoque', icon: Box, roles: ['admin', 'chef'] },
    { view: AppView.MANAGEMENT, label: 'Finanças', icon: BarChart3, roles: ['admin'] },
  ];

  const items = allItems.filter(item => item.roles.includes(role));

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-white/5 backdrop-blur-xl z-50 rounded-t-[32px] border-t border-white/10 shadow-2xl">
      {items.map((item) => {
        const isActive = currentView === item.view;
        const Icon = item.icon;
        return (
          <button
            key={item.view}
            onClick={() => onNavigate(item.view)}
            className={`flex flex-col items-center justify-center px-4 py-2 transition-all active:scale-90 duration-150 rounded-2xl ${
              isActive 
                ? 'bg-white/10 text-white border border-white/10 shadow-inner' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Icon size={isActive ? 24 : 20} className="mb-0.5" />
            <span className="font-['Epilogue'] text-[10px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
