import React from 'react';
import { Notification } from '../types';
import { Bell, Package, X, Check, CircleAlert, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NotificationPanelProps {
  notifications: Notification[];
  onClose: () => void;
  onMarkAsRead: (id: string) => void;
  onClearAll: () => void;
}

export default function NotificationPanel({ 
  notifications, 
  onClose, 
  onMarkAsRead,
  onClearAll 
}: NotificationPanelProps) {
  return (
    <div className="fixed inset-0 z-[100] md:inset-auto md:top-20 md:right-10 md:w-96 md:h-[600px] pointer-events-none">
      <motion.div 
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        className="w-full h-full glass-card border border-white/20 shadow-2xl flex flex-col pointer-events-auto overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-indigo-500/5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 rounded-xl text-indigo-400">
              <Bell size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight leading-none">Notificações</h3>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                {notifications.filter(n => !n.read).length} não lidas
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full text-slate-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-4">
          {notifications.length > 0 ? (
            notifications.map((n) => (
              <motion.div 
                key={n.id}
                layout
                onClick={() => !n.read && onMarkAsRead(n.id)}
                className={`flex gap-4 p-4 rounded-2xl border transition-all cursor-pointer group ${
                  n.read 
                    ? 'bg-white/5 border-white/5 opacity-60' 
                    : 'bg-indigo-500/10 border-indigo-500/20 shadow-lg shadow-indigo-500/5'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                  n.priority === 'high' ? 'bg-red-500/20 text-red-400 border-red-500/20' :
                  n.priority === 'medium' ? 'bg-amber-500/20 text-amber-400 border-amber-500/20' :
                  'bg-indigo-500/20 text-indigo-400 border-indigo-500/20'
                }`}>
                  {n.type === 'stock' ? <Package size={20} /> : <CircleAlert size={20} />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-white text-sm tracking-tight truncate pr-2">{n.title}</h4>
                    <span className="text-[8px] font-black text-slate-500 uppercase tracking-tighter shrink-0 flex items-center gap-1">
                      <Clock size={8} /> {Math.floor((Date.now() - n.timestamp.getTime()) / 60000)}m
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                    {n.message}
                  </p>
                </div>

                {!n.read && (
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0 animate-pulse" />
                )}
              </motion.div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
              <Bell size={48} className="mb-4 text-slate-500" />
              <p className="text-white font-bold tracking-tight">Tudo em ordem!</p>
              <p className="text-slate-500 text-xs mt-1">Nenhuma nova notificação</p>
            </div>
          )}
        </div>

        {/* Footer */}
        {notifications.length > 0 && (
          <div className="p-4 border-t border-white/10 bg-white/5">
            <button 
              onClick={onClearAll}
              className="w-full py-3 text-[10px] font-black font-['Epilogue'] uppercase tracking-widest text-slate-500 hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <Check size={14} /> Marcar todas como lidas
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
