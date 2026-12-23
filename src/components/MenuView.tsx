import { useState } from 'react';
import { AppView, Product, ProductAddon } from '../types';
import { Search, Star, Plus, UtensilsCrossed, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MenuViewProps {
  onNavigate: (view: AppView) => void;
  addToCart: (product: Product, selectedAddons?: ProductAddon[]) => void;
  selectedTable: string | null;
  products: Product[];
}

export default function MenuView({ onNavigate, addToCart, selectedTable, products = [] }: MenuViewProps) {
  const categories = ['Todos', 'Café da Manhã', 'Bebidas Naturais', 'Especiais da Casa', 'Doces'];
  const [customName, setCustomName] = useState('');
  const [customPrice, setCustomPrice] = useState('');

  // Addon selection state
  const [showAddonModal, setShowAddonModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeAddons, setActiveAddons] = useState<ProductAddon[]>([]);

  const handleOpenAddons = (product: Product) => {
    if (product.addonGroups && product.addonGroups.length > 0) {
      setSelectedProduct(product);
      setActiveAddons([]);
      setShowAddonModal(true);
    } else {
      addToCart(product);
    }
  };

  const toggleAddon = (addon: ProductAddon) => {
    setActiveAddons(prev => 
      prev.find(a => a.id === addon.id)
        ? prev.filter(a => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const handleConfirmAddons = () => {
    if (selectedProduct) {
      addToCart(selectedProduct, activeAddons);
      setShowAddonModal(false);
      setSelectedProduct(null);
      setActiveAddons([]);
    }
  };

  const handleAddCustom = () => {
    if (!customName || !customPrice) return;
    
    const price = parseFloat(customPrice.replace(',', '.'));
    if (isNaN(price)) return;

    const customProduct: Product = {
      id: `custom-${Date.now()}`,
      name: customName,
      price: price,
      description: 'Item personalizado/individual',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop',
      category: 'Personalizado',
      isActive: true,
      tags: ['Especial']
    };

    addToCart(customProduct);
    setCustomName('');
    setCustomPrice('');
  };

  return (
    <main className="pt-8 pb-32 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <section className="mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Nosso Cardápio</h2>
            <p className="text-slate-400 font-medium">Sabores autênticos da floresta para o seu dia.</p>
          </div>
          {selectedTable && (
            <div className="bg-indigo-500/10 border border-indigo-500/30 px-4 py-2 rounded-2xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-300">
                <Plus size={16} />
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Pedido para</p>
                <p className="text-sm font-bold text-white tracking-tight">Mesa {selectedTable}</p>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-accent focus:ring-1 focus:ring-primary-accent transition-colors text-white placeholder-slate-500 shadow-sm backdrop-blur-sm" 
              placeholder="Buscar pratos, ingredientes..." 
              type="text"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 w-full no-scrollbar snap-x">
            {categories.map((cat, i) => (
              <button 
                key={i}
                className={`snap-start shrink-0 px-6 py-2 rounded-full font-semibold text-sm transition-colors whitespace-nowrap border ${i === 0 ? 'bg-primary-accent text-white border-primary-accent shadow-lg shadow-indigo-900/40' : 'bg-white/5 text-slate-400 hover:text-white border-white/10 hover:bg-white/10'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Custom Item Card */}
        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 border-dashed border-indigo-500/30 bg-indigo-500/5 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                <UtensilsCrossed size={20} />
              </div>
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-widest">Item Personalizado</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Pedido Individual</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nome do Item</label>
                <input 
                  type="text"
                  placeholder="Ex: Peixe Especial Fora do Menu"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Preço (R$)</label>
                <input 
                  type="text"
                  placeholder="0,00"
                  value={customPrice}
                  onChange={(e) => setCustomPrice(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-indigo-500/50 font-mono"
                />
              </div>
            </div>
          </div>

          <button 
            onClick={handleAddCustom}
            disabled={!customName || !customPrice}
            className="w-full py-4 bg-indigo-500 disabled:opacity-40 disabled:grayscale text-white rounded-xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-indigo-950/40 hover:bg-indigo-600 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Plus size={16} /> Adicionar à Comanda
          </button>
        </motion.article>

        {products.map((product) => (
          <motion.article 
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group relative glass-card p-0 overflow-hidden shadow-sm hover:shadow-2xl transition-all border-white/10 hover:border-white/20"
          >
            <div className="aspect-[4/3] w-full relative overflow-hidden bg-white/5">
              <img 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                src={product.image} 
              />
              {product.rating && (
                <div className="absolute top-4 right-4 bg-slate-900/60 backdrop-blur-md border border-white/20 rounded-full px-3 py-1 flex items-center gap-1 shadow-sm">
                  <Star size={12} className="text-secondary-accent fill-current" />
                  <span className="text-[10px] font-bold text-white">{product.rating}</span>
                </div>
              )}
            </div>
            <div className="p-6 relative">
              <button 
                onClick={() => handleOpenAddons(product)}
                className="absolute -top-6 right-6 w-12 h-12 bg-primary-accent text-white rounded-full flex items-center justify-center shadow-lg transform group-hover:-translate-y-1 transition-transform"
              >
                <Plus size={24} />
              </button>
              <div className="flex flex-wrap gap-2 mb-3">
                {product.tags?.map((tag, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[9px] font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-lg font-bold text-white mb-1">{product.name}</h3>
              <p className="text-xs text-slate-400 mb-4 line-clamp-2">{product.description}</p>
              <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/5">
                <span className="text-lg font-bold text-secondary-accent">R$ {product.price.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
          </motion.article>
        ))}
      </section>

      {/* Addon Modal */}
      <AnimatePresence>
        {showAddonModal && selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddonModal(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-slate-900 border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">Adicionais</h3>
                  <p className="text-xs text-slate-400 font-medium">{selectedProduct.name}</p>
                </div>
                <button 
                  onClick={() => setShowAddonModal(false)}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-8 overflow-y-auto max-h-[60vh] custom-scrollbar">
                {selectedProduct.addonGroups?.map((group) => (
                  <div key={group.id} className="space-y-4">
                    <div className="flex justify-between items-end">
                      <h4 className="text-sm font-black text-white uppercase tracking-widest">{group.name}</h4>
                      <span className="text-[10px] text-slate-500 font-bold uppercase">
                        {group.required ? 'Obrigatório' : 'Opcional'} • Máx {group.maxChoices}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {group.options.map((addon) => {
                        const isSelected = activeAddons.find(a => a.id === addon.id);
                        return (
                          <button 
                            key={addon.id}
                            onClick={() => toggleAddon(addon)}
                            className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                              isSelected 
                                ? 'bg-indigo-500/10 border-indigo-500/50 text-white' 
                                : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${
                                isSelected ? 'bg-indigo-500 border-indigo-500' : 'border-white/20'
                              }`}>
                                {isSelected && <Check size={14} className="text-white" />}
                              </div>
                              <span className="font-bold text-sm">{addon.name}</span>
                            </div>
                            <span className="font-mono text-sm text-emerald-400">
                              {addon.price > 0 ? `+ R$ ${addon.price.toFixed(2).replace('.', ',')}` : 'Grátis'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-white/5 flex flex-col gap-4">
                <div className="flex items-center justify-between text-sm px-2">
                  <span className="text-slate-400 font-medium">Total do Item</span>
                  <span className="text-white font-black text-xl italic tracking-tighter">
                    R$ {(selectedProduct.price + activeAddons.reduce((s, a) => s + a.price, 0)).toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <button 
                  onClick={handleConfirmAddons}
                  className="w-full py-4 bg-indigo-500 text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-indigo-950/40 hover:bg-indigo-600 active:scale-95 transition-all"
                >
                  Confirmar e Adicionar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
