import React, { useState } from 'react';
import { Product, AppView, ProductAddon } from '../types';
import { 
  Search, 
  ChevronLeft, 
  ShoppingCart, 
  MapPin, 
  Star, 
  Heart,
  Plus,
  Minus,
  Info,
  Clock,
  ArrowRight,
  Hand,
  QrCode,
  X,
  Check,
  Users,
  Flame
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DigitalMenuViewProps {
  onNavigate: (view: AppView) => void;
  addToCart: (product: Product, selectedAddons?: ProductAddon[]) => void;
  selectedTable?: string | null;
  cartCount: number;
  products: Product[];
}

export default function DigitalMenuView({ onNavigate, addToCart, selectedTable, cartCount, products = [] }: DigitalMenuViewProps) {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeAddons, setActiveAddons] = useState<ProductAddon[]>([]);
  const [quantity, setQuantity] = useState(1);

  const toggleAddon = (addon: ProductAddon) => {
    setActiveAddons(prev => 
      prev.find(a => a.id === addon.id)
        ? prev.filter(a => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const categories = ['Todos', ...Array.from(new Set((products || []).map(p => p.category)))];

  const filteredProducts = (products || []).filter(p => {
    const matchesCategory = activeCategory === 'Todos' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-32">
      {/* Hero Header */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200" 
          alt="Restaurant Hero"
          className="w-full h-full object-cover opacity-60 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
        
        <div className="absolute top-8 left-6 right-6 flex justify-between items-center">
          <div className="flex gap-3">
            <button 
              onClick={() => onNavigate(AppView.HOME)}
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => onNavigate(AppView.QR_CODE)}
              className="w-10 h-10 rounded-full bg-indigo-500/80 backdrop-blur-md border border-indigo-400/50 flex items-center justify-center text-white shadow-lg shadow-indigo-900/40"
              title="Gerar QR Code do Cardápio"
            >
              <QrCode size={20} />
            </button>
          </div>
          
          <div className="flex gap-3">
             <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
              <Heart size={20} />
            </button>
            <button 
              onClick={() => onNavigate(AppView.CART)}
              className="px-4 h-10 rounded-full bg-indigo-500 backdrop-blur-md border border-indigo-400 flex items-center gap-2 text-white font-bold shadow-lg shadow-indigo-900/40"
            >
              <ShoppingCart size={18} />
              <span className="text-sm">Saborear</span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-6 right-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2"
          >
            <div className="flex items-center gap-2 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <MapPin size={12} />
              {selectedTable ? `Mesa ${selectedTable}` : 'Balcão Regional'}
            </div>
            <h1 className="text-4xl font-black tracking-tighter italic">Amanhecer Amazônico</h1>
            <p className="text-slate-400 text-sm font-medium">Sabores autênticos da floresta no coração da cidade.</p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 -mt-6 relative z-10">
        {/* Search Bar */}
        <div className="relative mb-10 group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Qual sabor da Amazônia você busca?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#121212] border border-white/5 rounded-[28px] py-5 pl-14 pr-6 text-sm focus:outline-none focus:border-indigo-500/50 transition-all shadow-xl"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar mb-10 -mx-6 px-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                activeCategory === cat 
                  ? 'bg-indigo-500 border-indigo-400 text-white shadow-lg shadow-indigo-900/40' 
                  : 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Call Waiter Quick Action */}
        <div className="mb-12">
          <button className="w-full glass-card p-5 border-indigo-500/20 bg-indigo-500/5 flex items-center justify-between group hover:border-indigo-500/40 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                <Hand size={24} />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-white">Chamar Atendente</p>
                <p className="text-[10px] text-slate-500 font-medium tracking-tight">Estamos prontos para te ajudar.</p>
              </div>
            </div>
            <ArrowRight size={20} className="text-slate-600 group-hover:text-indigo-400 transition-colors" />
          </button>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedProduct(product)}
                className="group cursor-pointer"
              >
                <div className="glass-card overflow-hidden border-white/5 group-hover:border-indigo-500/30 transition-all flex flex-col h-full bg-[#0a0a0a]">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
                    
                    {product.tags && product.tags.length > 0 && (
                      <div className="absolute top-4 left-4 flex gap-2">
                        {product.tags.slice(0, 1).map(tag => (
                          <span key={tag} className="px-3 py-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-[9px] font-black uppercase tracking-widest text-indigo-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-full border border-white/10 text-amber-400">
                      <Star size={10} fill="currentColor" />
                      <span className="text-[10px] font-bold text-white">{product.rating}</span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col gap-3">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-indigo-300 transition-colors">{product.name}</h3>
                      <span className="text-indigo-400 font-black text-base whitespace-nowrap">
                        R$ {product.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">{product.description}</p>
                    
                    <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[10px] text-slate-600 font-bold uppercase tracking-widest">
                        <Clock size={12} />
                        25 min
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                        className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-indigo-500 hover:text-white hover:border-indigo-400 transition-all active:scale-90"
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center px-0 sm:px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm" 
            />
            
            <motion.div 
              layoutId={`product-${selectedProduct.id}`}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="relative w-full max-w-2xl bg-[#111] border-t sm:border border-white/10 sm:rounded-[40px] overflow-hidden"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="relative h-72 md:h-96">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
              </div>

              <div className="p-8 md:p-12 -mt-10 relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                  <div>
                    <span className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2 inline-block">
                      {selectedProduct.category}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-black tracking-tighter text-white mb-2">{selectedProduct.name}</h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {selectedProduct.tags?.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-black uppercase tracking-widest text-indigo-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-slate-500 font-bold text-[10px] uppercase tracking-widest">
                      <div className="flex items-center gap-1.5 text-amber-400">
                        <Star size={14} fill="currentColor" />
                        <span className="text-white">{selectedProduct.rating || '5.0'}</span>
                      </div>
                      {selectedProduct.prepTime && (
                        <>
                          <span className="opacity-20">•</span>
                          <div className="flex items-center gap-1.5">
                            <Clock size={14} />
                            <span>{selectedProduct.prepTime}</span>
                          </div>
                        </>
                      )}
                      {selectedProduct.serves && (
                        <>
                          <span className="opacity-20">•</span>
                          <div className="flex items-center gap-1.5 text-emerald-400">
                            <Users size={14} />
                            <span>{selectedProduct.serves}</span>
                          </div>
                        </>
                      )}
                      {selectedProduct.calories && (
                        <>
                          <span className="opacity-20">•</span>
                          <div className="flex items-center gap-1.5 text-orange-400">
                            <Flame size={14} />
                            <span>{selectedProduct.calories}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="text-3xl font-black text-secondary-accent italic">
                    R$ {selectedProduct.price.toFixed(2).replace('.', ',')}
                  </div>
                </div>

                <div className="p-6 bg-white/2 rounded-[24px] border border-white/5 mb-10">
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed italic font-medium">
                    "{selectedProduct.description}"
                  </p>
                </div>

                {/* Addon Groups */}
                {selectedProduct.addonGroups && selectedProduct.addonGroups.length > 0 && (
                  <div className="mb-10 space-y-8">
                    {selectedProduct.addonGroups.map((group) => (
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
                )}

                <div className="flex gap-4">
                  <div className="flex items-center bg-white/5 border border-white/10 rounded-[28px] p-2 pr-4 min-w-[140px]">
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center text-slate-500 transition-colors"
                    >
                      <Minus size={20} />
                    </button>
                    <span className="flex-1 text-center font-black text-lg text-white">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(q => q + 1)}
                      className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center text-indigo-400 transition-colors"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                  <button 
                    onClick={() => {
                      for (let i = 0; i < quantity; i++) {
                        addToCart(selectedProduct, activeAddons);
                      }
                      setSelectedProduct(null);
                      setActiveAddons([]);
                      setQuantity(1);
                    }}
                    className="flex-1 bg-indigo-500 text-white font-black text-sm uppercase tracking-widest h-14 rounded-[28px] shadow-xl shadow-indigo-900/40 hover:bg-indigo-600 transition-all active:scale-95 flex items-center justify-center gap-3"
                  >
                    <Plus size={20} />
                    Adicionar à Sacola
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Cart Bar */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-10 left-6 right-6 z-50 flex justify-center"
          >
            <button 
              onClick={() => onNavigate(AppView.CART)}
              className="w-full max-w-md bg-indigo-500 text-white h-16 rounded-full shadow-2xl shadow-indigo-900/60 border border-indigo-400 flex items-center justify-between px-8 group active:scale-95 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-black text-sm">
                  {cartCount}
                </div>
                <span className="font-black uppercase tracking-widest text-xs">Visualizar Sacola</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-tighter opacity-60 italic">O Sabor Espera</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
