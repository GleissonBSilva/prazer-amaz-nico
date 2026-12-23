import React, { useState } from 'react';
import { AppView, Notification } from '../types';
import { Bell, Settings } from 'lucide-react';
import NotificationPanel from './NotificationPanel';
import { AnimatePresence } from 'motion/react';

interface TopAppBarProps {
  onNavigate: (view: AppView) => void;
  currentUser?: any;
}

export default function TopAppBar({ onNavigate, currentUser }: TopAppBarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'stock',
      priority: 'high',
      title: 'Estoque Crítico: Café Torrado',
      message: 'Restam apenas 2 unidades. Considere repor o estoque imediatamente.',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      read: false,
    },
    {
      id: '2',
      type: 'stock',
      priority: 'medium',
      title: 'Estoque Baixo: Suco de Cupuaçu',
      message: 'O item atingiu o limite de alerta de 20%.',
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      read: false,
    },
    {
      id: '3',
      type: 'system',
      priority: 'low',
      title: 'Backup Concluído',
      message: 'O backup diário do banco de dados foi realizado com sucesso.',
      timestamp: new Date(Date.now() - 1000 * 60 * 120),
      read: true,
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAll = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <>
      <header className="fixed top-0 w-full z-50 glass-header flex items-center justify-between px-6 py-4 h-16">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigate(AppView.PROFILE)}
            className="w-12 h-12 rounded-full border-2 border-primary-accent p-0.5 transition-transform active:scale-95 duration-200"
          >
            <img 
              alt="User profile photo" 
              className="w-full h-full bg-indigo-400 rounded-full object-cover" 
              src={currentUser?.photo || "https://lh3.googleusercontent.com/aida-public/AB6AXuB4r9j0r7KbcjCCR1IuJBIEb1uPWoSYzCNVRhsYHoKteqqNxKPucTDifUOCQRnyV5YLvaZc4nFNPNS_1KuiRVVyBgq8-5ytIBRkNOE99Yg3dR6hJB-SIcr9otyt4UEEC10NpqmsfEiZB3ZtUY4tQmIcWlffEj7kpcag3FIi_0Wbe7jST_ZknGJ9t3OdX2u6dfq-KT8fxFwxaqceQs0LYhSoQskozpwf7G_Xsdn-a7Mia8tZZTcmC4hx16-ZvksaKcUtju3k_BqE9NLK"} 
            />
          </button>
        </div>
        <div className="text-white font-['Epilogue'] font-bold text-xl tracking-tight">
          Amanhecer Amazônico
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => onNavigate(AppView.SETTINGS)}
            className="p-3 bg-white/5 border border-white/10 rounded-full text-white hover:bg-white/10 transition-all active:scale-95"
          >
            <Settings size={20} />
          </button>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-3 border rounded-full transition-all active:scale-95 relative ${
              showNotifications 
                ? 'bg-indigo-500 text-white border-indigo-400' 
                : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
            }`}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[8px] font-black flex items-center justify-center rounded-full border-2 border-slate-950 -translate-x-0.5 translate-y-0.5">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {showNotifications && (
          <NotificationPanel 
            notifications={notifications}
            onClose={() => setShowNotifications(false)}
            onMarkAsRead={markAsRead}
            onClearAll={clearAll}
          />
        )}
      </AnimatePresence>
    </>
  );
}
