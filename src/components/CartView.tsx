import { AppView, CartItem } from '../types';
import { ArrowLeft, Trash2, Minus, Plus, PlusCircle, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface CartViewProps {
  cart: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  onFinalize: () => void;
  onNavigate: (view: AppView) => void;
  subtotal: number;
  deliveryFee: number;
  total: number;
  selectedTable: string | null;
}

export default function CartView({ 
  cart, 
  updateQuantity, 
  removeFromCart, 
  onFinalize, 
  onNavigate,
  subtotal,
  deliveryFee,
  total,
  selectedTable
}: CartViewProps) {
  return (
    <div className="bg-background min-h-screen pb-32">
      {/* Top Bar (Override to include back button) */}
      <header className="fixed top-0 w-full z-50 glass-header flex items-center justify-between px-6 py-4 h-16">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigate(AppView.MENU)}
            className="text-white hover:bg-white/10 transition-all active:scale-95 duration-200 p-2 rounded-full border border-white/10"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight leading-none">Sacola</h1>
            {selectedTable && (
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mt-1">Mesa {selectedTable}</p>
            )}
          </div>
        </div>
        <button 
          className="text-slate-400 hover:text-red-400 p-2 transition-colors"
          onClick={() => cart.forEach(item => removeFromCart(item.product.id))}
        >
          <Trash2 size={20} />
        </button>
      </header>

      <main className="pt-24 px-4 max-w-4xl mx-auto space-y-8">
        {/* Order Items */}
        <section className="space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10 border-dashed">
              <p className="text-slate-400 mb-6 font-medium">Sua sacola está vazia.</p>
              <button 
                onClick={() => onNavigate(AppView.MENU)}
                className="bg-primary-accent text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 mx-auto active:scale-95 transition-transform"
              >
                <PlusCircle size={20} /> Adicionar itens
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const addonTotal = item.selectedAddons?.reduce((sum, a) => sum + a.price, 0) || 0;
              const unitPrice = item.product.price + addonTotal;
              const itemKey = `${item.product.id}-${JSON.stringify(item.selectedAddons)}`;
              
              return (
                <motion.div 
                  key={itemKey}
                  layout
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex gap-4 items-start shadow-lg"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-white/10 relative">
                    <img alt={item.product.name} className="w-full h-full object-cover opacity-90" src={item.product.image} />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between h-full">
                    <div>
                      <h3 className="font-bold text-white truncate text-lg tracking-tight">{item.product.name}</h3>
                      {item.selectedAddons && item.selectedAddons.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {item.selectedAddons.map(a => (
                            <span key={a.id} className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[8px] font-black uppercase tracking-tighter rounded-md">
                              + {a.name}
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mt-2">{item.product.category}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="font-black text-lg text-secondary-accent italic tracking-tighter">
                        R$ {unitPrice.toFixed(2).replace('.', ',')}
                      </span>
                      <div className="flex items-center bg-white/10 rounded-full border border-white/10 overflow-hidden p-0.5">
                        <button 
                          onClick={() => updateQuantity(itemKey, -1)}
                          className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 transition-colors rounded-full"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center font-bold text-sm text-white">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(itemKey, 1)}
                          className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 transition-colors rounded-full"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
          
          {cart.length > 0 && (
            <button 
              onClick={() => onNavigate(AppView.MENU)}
              className="w-full py-4 bg-white/5 border border-dashed border-white/20 rounded-2xl text-slate-300 font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
            >
              <PlusCircle size={20} />
              Adicionar mais itens
            </button>
          )}
        </section>

        {/* Summary */}
        {cart.length > 0 && (
          <section className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6">Resumo do Pedido</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-slate-400">
                <span>Subtotal</span>
                <span className="text-white font-medium">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span>Taxa de Entrega</span>
                <span className="text-white font-medium">R$ {deliveryFee.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="pt-6 border-t border-white/10 flex justify-between items-center mt-2">
                <span className="text-2xl font-bold text-white">Total</span>
                <span className="text-2xl font-bold text-secondary-accent drop-shadow-lg">R$ {total.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Bottom Action Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 w-full bg-slate-900/60 backdrop-blur-xl border-t border-white/10 p-4 pb-10 z-40">
          <div className="max-w-4xl mx-auto flex gap-4">
            <button 
              onClick={onFinalize}
              className="flex-1 bg-primary-accent text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-900/40 active:scale-95 duration-150"
            >
              <CheckCircle size={22} />
              Finalizar Pedido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
