import React, { useState } from 'react';
import { AppView, InventoryItem, Product } from '../types';
import { 
  Download, 
  Plus, 
  Box as InventoryIcon, 
  AlertTriangle as Warning, 
  LayoutGrid as Category, 
  Check, 
  Search, 
  Edit, 
  X, 
  Camera, 
  Trash2,
  UtensilsCrossed,
  Tag,
  ChevronLeft,
  ChevronRight,
  GripVertical,
  Scale
} from 'lucide-react';
import { INVENTORY as INITIAL_INVENTORY } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { AddonGroup, RecipeIngredient, ProductAddon } from '../types';

interface InventoryViewProps {
  onNavigate: (view: AppView) => void;
  menuProducts: Product[];
  onUpdateMenuProducts: (products: Product[]) => void;
  inventory: InventoryItem[];
  onUpdateInventory: (inventory: InventoryItem[]) => void;
}

type TabType = 'insumos' | 'cardapio';

export default function InventoryView({ 
  onNavigate, 
  menuProducts = [], 
  onUpdateMenuProducts = () => {},
  inventory = [],
  onUpdateInventory = () => {}
}: InventoryViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>('insumos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [formData, setFormData] = useState<any>({
    name: '',
    sku: '',
    category: '',
    quantity: 0,
    unit: 'un',
    price: 0,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop',
    description: '',
    isActive: true,
    printTitle: '',
    addonGroups: [],
    recipe: []
  });

  const [isAddonModalOpen, setIsAddonModalOpen] = useState(false);
  const [editingAddonGroup, setEditingAddonGroup] = useState<AddonGroup | null>(null);
  const [addonGroupForm, setAddonGroupForm] = useState<any>({
    name: '',
    minChoices: 0,
    maxChoices: 1,
    required: false,
    options: []
  });

  const [activeStockControl, setActiveStockControl] = useState<'direct' | 'recipe'>('direct');
  const [modalTab, setModalTab] = useState<'geral' | 'adicionais' | 'estoque'>('geral');

  const filteredItems = activeTab === 'insumos' 
    ? inventory.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.sku.toLowerCase().includes(searchQuery.toLowerCase()))
    : (menuProducts || []).filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const openModal = (item?: any) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        ...item,
        quantity: activeTab === 'insumos' ? (item.quantity ?? 0) : (item.stock ?? 0),
        isActive: item.isActive ?? true,
        printTitle: item.printTitle ?? '',
        prepTime: item.prepTime ?? '',
        serves: item.serves ?? '',
        calories: item.calories ?? '',
        addonGroups: item.addonGroups ?? [],
        recipe: item.recipe ?? [],
        description: item.description ?? ''
      });
      setActiveStockControl(item.recipe && item.recipe.length > 0 ? 'recipe' : 'direct');
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        sku: activeTab === 'insumos' ? `SKU-${Math.floor(Math.random() * 1000)}` : '',
        category: activeTab === 'insumos' ? 'Frutas' : 'Especiais da Casa',
        quantity: 0,
        unit: activeTab === 'insumos' ? 'kg' : 'un',
        price: 0,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop',
        description: '',
        isActive: true,
        printTitle: '',
        prepTime: '',
        serves: '',
        calories: '',
        addonGroups: [],
        recipe: []
      });
      setActiveStockControl('direct');
    }
    setModalTab('geral');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (activeTab === 'insumos') {
      const quantityNum = parseFloat(formData.quantity.toString());
      const status = quantityNum < 10 ? 'baixo' : 'bom';
      const newItem = { 
        ...formData, 
        quantity: quantityNum,
        price: parseFloat(formData.price.toString()),
        stockStatus: status 
      } as InventoryItem;
      
      if (editingItem) {
        onUpdateInventory(inventory.map(item => item.id === editingItem.id ? newItem : item));
      } else {
        onUpdateInventory([...inventory, { ...newItem, id: Date.now().toString() }]);
      }
    } else {
      const newProduct = {
        ...formData,
        price: parseFloat(formData.price.toString()),
        stock: parseInt(formData.quantity.toString()),
        recipe: activeStockControl === 'recipe' ? formData.recipe : []
      } as Product;
      
      if (editingItem) {
        onUpdateMenuProducts(menuProducts.map(p => p.id === editingItem.id ? newProduct : p));
      } else {
        onUpdateMenuProducts([...menuProducts, { ...newProduct, id: Date.now().toString() }]);
      }
    }
    closeModal();
  };

  const openAddonModal = (group?: AddonGroup) => {
    if (group) {
      setEditingAddonGroup(group);
      setAddonGroupForm({...group});
    } else {
      setEditingAddonGroup(null);
      setAddonGroupForm({
        id: Date.now().toString(),
        name: '',
        minChoices: 0,
        maxChoices: 1,
        required: false,
        options: []
      });
    }
    setIsAddonModalOpen(true);
  };

  const deleteProductAddon = (id: string) => {
    setAddonGroupForm({
      ...addonGroupForm,
      options: addonGroupForm.options.filter((o: any) => o.id !== id)
    });
  };

  const saveAddonGroup = () => {
    const updatedGroups = editingAddonGroup 
      ? formData.addonGroups.map((g: any) => g.id === editingAddonGroup.id ? addonGroupForm : g)
      : [...formData.addonGroups, addonGroupForm];
    
    setFormData({...formData, addonGroups: updatedGroups});
    setIsAddonModalOpen(false);
  };

  const deleteAddonGroup = (id: string) => {
    setFormData({...formData, addonGroups: formData.addonGroups.filter((g: any) => g.id !== id)});
  };

  const addIngredientToRecipe = () => {
    const firstInventoryItem = inventory[0];
    if (!firstInventoryItem) return;
    
    const newIngredient: RecipeIngredient = {
      id: Date.now().toString(),
      inventoryItemId: firstInventoryItem.id,
      quantity: 1
    };
    setFormData({...formData, recipe: [...(formData.recipe || []), newIngredient]});
  };

  const updateRecipeIngredient = (id: string, field: keyof RecipeIngredient, value: any) => {
    setFormData({
      ...formData,
      recipe: formData.recipe.map((ing: any) => ing.id === id ? {...ing, [field]: value} : ing)
    });
  };

  const removeIngredientFromRecipe = (id: string) => {
    setFormData({
      ...formData,
      recipe: formData.recipe.filter((ing: any) => ing.id !== id)
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Deseja excluir este item?')) {
      if (activeTab === 'insumos') {
        onUpdateInventory(inventory.filter(item => item.id !== id));
      } else {
        onUpdateMenuProducts(menuProducts.filter(p => p.id !== id));
      }
    }
  };

  return (
    <main className="container mx-auto px-4 md:px-10 py-8 max-w-7xl pb-32">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Gestão do Estabelecimento</h2>
          <p className="text-slate-400 font-medium">Controle seu cardápio e estoque em um só lugar.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
            <Download size={18} /> Exportar
          </button>
          <button 
            onClick={() => openModal()}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-indigo-500 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-indigo-950/40 hover:bg-indigo-600 transition-all active:scale-95"
          >
            <Plus size={20} /> Novo {activeTab === 'insumos' ? 'Insumo' : 'Produto'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 mb-8 w-fit">
        <button 
          onClick={() => setActiveTab('insumos')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'insumos' ? 'bg-white/10 text-white shadow-inner' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <InventoryIcon size={16} /> Insumos
        </button>
        <button 
          onClick={() => setActiveTab('cardapio')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'cardapio' ? 'bg-white/10 text-white shadow-inner' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <UtensilsCrossed size={16} /> Cardápio
        </button>
      </div>

      {/* Summary Chips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-card relative overflow-hidden bg-white/5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center border border-indigo-500/30">
              {activeTab === 'insumos' ? <InventoryIcon size={24} /> : <UtensilsCrossed size={24} />}
            </div>
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Itens Cadastrados</h3>
          </div>
          <p className="text-4xl font-extrabold text-white">{filteredItems.length}</p>
        </div>

        <div className="glass-card bg-red-500/5 border-red-500/20 relative overflow-hidden">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-red-500/20 text-red-300 flex items-center justify-center border border-red-500/30">
              <Warning size={24} />
            </div>
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Atenção Necessária</h3>
          </div>
          <p className="text-4xl font-extrabold text-red-400">
            {activeTab === 'insumos' 
              ? inventory.filter(i => i.stockStatus === 'baixo').length
              : menuProducts.filter(p => (p.stock || 0) < 5).length}
          </p>
        </div>

        <div className="glass-card bg-emerald-500/5 border-emerald-500/20 relative overflow-hidden">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center border border-emerald-500/30">
              <Check size={24} />
            </div>
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Valor do {activeTab === 'insumos' ? 'Estoque' : 'Cardápio'}</h3>
          </div>
          <p className="text-4xl font-extrabold text-white">
            R$ {filteredItems.reduce((acc, curr: any) => acc + (curr.price * (activeTab === 'insumos' ? (curr.quantity || 0) : 1)), 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="glass-card p-0 overflow-hidden bg-white/5 border-white/10">
        <div className="p-8 border-b border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <h3 className="text-xl font-bold text-white tracking-tight w-full md:w-auto">
            {activeTab === 'insumos' ? 'Insumos e Matéria-Prima' : 'Produtos do Cardápio'}
          </h3>
          <div className="flex w-full md:w-auto gap-4">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500 transition-colors text-white placeholder-slate-600" 
                placeholder="Buscar..."
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/5 uppercase tracking-[0.2em] text-[10px] font-black text-slate-500">
                <th className="p-6">Item</th>
                <th className="p-6">Categoria</th>
                <th className="p-6 text-center">{activeTab === 'insumos' ? 'Qtd/Estoque' : 'Status'}</th>
                <th className="p-6">Preço/Custo</th>
                <th className="p-6 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredItems.map((item: any) => (
                <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover bg-white/10 p-0.5 border border-white/10" />
                      <div>
                        <p className="font-bold text-base text-white tracking-tight">{item.name}</p>
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
                          {activeTab === 'insumos' ? item.sku : item.category}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold text-slate-400 border border-white/10 uppercase tracking-widest">
                      {item.category}
                    </span>
                  </td>
                  <td className="p-6 text-center">
                    {activeTab === 'insumos' ? (
                      <div className="flex flex-col items-center gap-2">
                        <span className={`text-sm font-bold ${item.stockStatus === 'baixo' ? 'text-red-400' : 'text-slate-200'}`}>
                          {item.quantity} {item.unit}
                        </span>
                        <div className="w-20 h-1 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${item.stockStatus === 'baixo' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'}`} 
                            style={{ width: item.stockStatus === 'baixo' ? '25%' : '80%' }} 
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1">
                        <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-black uppercase rounded">Disponível</span>
                        <span className="text-[10px] text-slate-500 font-bold">{item.stock || 0} em estoque</span>
                      </div>
                    )}
                  </td>
                  <td className="p-6 text-sm font-bold text-white">
                    R$ {item.price.toFixed(2).replace('.', ',')}
                    {activeTab === 'insumos' && <span className="text-slate-500 font-medium text-[10px] ml-1">/{item.unit}</span>}
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => openModal(item)}
                        className="text-slate-500 hover:text-white transition-colors p-2 bg-white/5 rounded-lg border border-white/5"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        className="text-slate-500 hover:text-red-400 transition-colors p-2 bg-white/5 rounded-lg border border-white/5"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-8 border-b border-white/5 flex items-center justify-between sticky top-0 bg-slate-900 z-10 font-sans">
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {editingItem ? 'Editar' : 'Novo'} {activeTab === 'insumos' ? 'Insumo' : 'Produto do Menu'}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-[0.2em] mt-1">
                    {activeTab === 'insumos' ? 'Gestão de Estoque Físico' : 'Gestão de Cardápio Digital'}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  {editingItem && (
                    <button 
                      type="button"
                      onClick={() => handleDelete(editingItem.id)}
                      className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-lg"
                    >
                      <Trash2 size={24} />
                    </button>
                  )}
                  <button onClick={closeModal} className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                    <X size={24} />
                  </button>
                </div>
              </div>

              {activeTab === 'cardapio' && (
                <div className="px-8 py-2 bg-white/2 border-b border-white/5 flex gap-1 sticky top-[108px] z-10 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setModalTab('geral')}
                    className={`px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      modalTab === 'geral' ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    Geral
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalTab('adicionais')}
                    className={`px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      modalTab === 'adicionais' ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    Adicionais
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalTab('estoque')}
                    className={`px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      modalTab === 'estoque' ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    Estoque
                  </button>
                </div>
              )}

              <form onSubmit={handleSave} className="p-8 space-y-10 max-h-[75vh] overflow-y-auto custom-scrollbar font-sans">
                {activeTab === 'insumos' || modalTab === 'geral' ? (
                  <>
                    {/* Image Section */}
                    <div className="flex flex-col items-center gap-6">
                      <div className="relative group">
                        <div className="w-40 h-40 rounded-full overflow-hidden bg-white/5 border-4 border-white/10 shadow-2xl relative">
                          <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Camera size={32} className="text-white" />
                          </div>
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                             <span className="text-[10px] font-black text-white uppercase tracking-widest whitespace-nowrap">R$ {formData.price}</span>
                          </div>
                        </div>
                        <button 
                          type="button" 
                          className="absolute top-0 right-0 w-10 h-10 bg-white shadow-xl rounded-xl flex items-center justify-center text-slate-900 border border-slate-200 hover:scale-110 mb-transition"
                          onClick={() => {
                            const url = prompt('Cole a URL da nova imagem:', formData.image);
                            if (url) setFormData({...formData, image: url});
                          }}
                        >
                          <Camera size={18} />
                        </button>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-white uppercase tracking-[0.2em]">{formData.name || 'Nome do Produto'}</p>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Adicionar Foto</p>
                      </div>
                    </div>

                    {/* Main Fields */}
                    <div className="space-y-8">
                      <div className="relative">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Nome do Produto</label>
                        <input 
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-transparent border-b-2 border-white/10 py-3 text-2xl font-bold text-white focus:outline-none focus:border-indigo-500 transition-colors uppercase placeholder:text-slate-700"
                          placeholder="NOME DO PRODUTO"
                        />
                      </div>

                      <div className="relative">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Descrição</label>
                        <textarea 
                          value={formData.description}
                          onChange={(e) => setFormData({...formData, description: e.target.value})}
                          className="w-full bg-transparent border-b-2 border-white/10 py-3 text-base font-medium text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors resize-none placeholder:text-slate-800"
                          placeholder="Descrição"
                          rows={2}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Categoria</label>
                          <input 
                            type="text"
                            required
                            value={formData.category}
                            onChange={(e) => setFormData({...formData, category: e.target.value})}
                            className="w-full bg-transparent border-b-2 border-white/10 py-3 text-lg font-bold text-white focus:outline-none focus:border-indigo-500 transition-colors uppercase"
                          />
                        </div>

                        {activeTab === 'cardapio' && (
                          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 self-end">
                            <span className="text-xs font-black text-white uppercase tracking-widest">Produto ativo?</span>
                            <button 
                              type="button"
                              onClick={() => setFormData({...formData, isActive: !formData.isActive})}
                              className={`w-14 h-7 rounded-full p-1 transition-colors ${formData.isActive ? 'bg-emerald-500' : 'bg-slate-700'}`}
                            >
                              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${formData.isActive ? 'translate-x-7' : 'translate-x-0'}`} />
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Preço - 1</label>
                          <div className="flex bg-white/5 rounded-2xl border border-white/10 overflow-hidden items-center px-4">
                            <span className="text-slate-500 font-bold pr-2 border-r border-white/10">R$</span>
                            <input 
                              type="number"
                              step="0.01"
                              required
                              value={formData.price}
                              onChange={(e) => setFormData({...formData, price: e.target.value})}
                              className="w-full bg-transparent py-4 px-4 text-xl font-bold text-white focus:outline-none placeholder:text-slate-700"
                            />
                            <div className="w-6 h-6 bg-indigo-500 rounded flex items-center justify-center">
                              <Check size={14} className="text-white" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Optional Info */}
                    {activeTab === 'cardapio' && (
                      <div className="space-y-6 pt-10 border-t border-white/5">
                        <div className="text-center">
                          <h4 className="text-indigo-400 text-sm font-bold tracking-tight">Outras informações (Opcional)</h4>
                        </div>
                        <div>
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Título na impressão</label>
                          <input 
                            type="text"
                            value={formData.printTitle}
                            onChange={(e) => setFormData({...formData, printTitle: e.target.value})}
                            className="w-full bg-transparent border-b border-white/10 py-3 text-lg font-medium text-white focus:outline-none focus:border-indigo-500 transition-colors"
                            placeholder="Nome que sai na cozinha"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                           <div>
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Tempo Prep.</label>
                            <input 
                              type="text"
                              value={formData.prepTime}
                              onChange={(e) => setFormData({...formData, prepTime: e.target.value})}
                              className="w-full bg-transparent border-b border-white/10 py-3 text-base font-medium text-white focus:outline-none focus:border-indigo-500 transition-colors"
                              placeholder="25-30 min"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Serve</label>
                            <input 
                              type="text"
                              value={formData.serves}
                              onChange={(e) => setFormData({...formData, serves: e.target.value})}
                              className="w-full bg-transparent border-b border-white/10 py-3 text-base font-medium text-white focus:outline-none focus:border-indigo-500 transition-colors"
                              placeholder="2 pessoas"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Calorias</label>
                            <input 
                              type="text"
                              value={formData.calories}
                              onChange={(e) => setFormData({...formData, calories: e.target.value})}
                              className="w-full bg-transparent border-b border-white/10 py-3 text-base font-medium text-white focus:outline-none focus:border-indigo-500 transition-colors"
                              placeholder="450 kcal"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ) : modalTab === 'adicionais' ? (
                  /* Add-ons Section */
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 text-center">
                        <h4 className="text-indigo-400 text-sm font-bold tracking-tight">Adicionais do produto</h4>
                        <p className="text-[10px] text-slate-500 font-medium">Crie adicionais que valerão apenas para este produto.</p>
                      </div>
                      <button 
                        type="button" 
                        onClick={() => openAddonModal()}
                        className="w-10 h-10 flex items-center justify-center text-indigo-400 hover:bg-white/5 rounded-xl border border-white/10"
                      >
                        <Plus size={24} />
                      </button>
                    </div>

                    <div className="space-y-4">
                       {formData.addonGroups.length === 0 && (
                         <div className="text-center py-12 border-2 border-dashed border-white/5 rounded-[32px]">
                           <Category className="mx-auto text-slate-700 mb-4" size={48} />
                           <p className="text-slate-500 text-sm font-medium">Nenhum adicional cadastrado.</p>
                           <button 
                             type="button"
                             onClick={() => openAddonModal()}
                             className="mt-4 text-indigo-400 text-xs font-black uppercase tracking-widest hover:underline"
                           >
                             Cadastrar Primeiro
                           </button>
                         </div>
                       )}
                       {formData.addonGroups.map((group: AddonGroup) => (
                         <div key={group.id} className="flex items-center justify-between p-6 bg-white/5 rounded-[24px] border border-white/10 group hover:border-indigo-500/30 transition-all">
                           <div className="flex items-center gap-4">
                             <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center border border-indigo-500/20">
                               <Category size={20} className="text-indigo-400" />
                             </div>
                             <div>
                               <span className="text-sm font-black text-white uppercase tracking-widest leading-none block mb-1">{group.name}</span>
                               <p className="text-[10px] text-slate-500 font-bold uppercase">
                                 {group.options.length} opções • {group.required ? 'Obrigatório' : 'Opcional'} • Máx {group.maxChoices}
                               </p>
                             </div>
                           </div>
                           <div className="flex gap-2">
                             <button type="button" onClick={() => openAddonModal(group)} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                               <Edit size={18} />
                             </button>
                             <button type="button" onClick={() => deleteAddonGroup(group.id)} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all">
                               <Trash2 size={18} />
                             </button>
                           </div>
                         </div>
                       ))}
                    </div>
                  </div>
                ) : (
                  /* Stock Control Section */
                  <div className="space-y-6">
                    <div className="text-center">
                      <h4 className="text-indigo-400 text-sm font-bold tracking-tight">Controle de estoque</h4>
                      <p className="text-[10px] text-slate-500 font-medium">{formData.name}</p>
                    </div>

                    <div className="flex gap-4">
                      <button 
                        type="button" 
                        onClick={() => setActiveStockControl('direct')}
                        className={`flex-1 py-6 rounded-[24px] flex flex-col items-center gap-3 border-2 transition-all ${activeStockControl === 'direct' ? 'bg-indigo-500 text-white border-indigo-400 shadow-xl shadow-indigo-950/20' : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'}`}
                      >
                        <InventoryIcon size={32} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Controle direto</span>
                      </button>
                      <button 
                         type="button" 
                         onClick={() => setActiveStockControl('recipe')}
                         className={`flex-1 py-6 rounded-[24px] flex flex-col items-center gap-3 border-2 transition-all ${activeStockControl === 'recipe' ? 'bg-indigo-500 text-white border-indigo-400 shadow-xl shadow-indigo-950/20' : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'}`}
                      >
                        <Scale size={32} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Controle por ficha técnica</span>
                      </button>
                    </div>

                    <div className="mt-8">
                    {activeStockControl === 'direct' ? (
                       <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 space-y-4">
                         <div className="flex justify-between items-center mb-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Estoque manual atual</label>
                           <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Unidades</span>
                         </div>
                         <input 
                           type="number"
                           value={formData.quantity}
                           onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                           className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-4 px-6 text-2xl font-bold text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                         />
                         <p className="text-[10px] text-slate-500 font-medium italic">* Esse valor é decrementado a cada venda confirmada.</p>
                       </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h5 className="text-sm font-bold text-white tracking-tight">Ingredientes da Ficha Técnica</h5>
                            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">Reduzirá o estoque dos insumos selecionados</p>
                          </div>
                          <button 
                            type="button" 
                            onClick={addIngredientToRecipe} 
                            className="bg-indigo-500/10 text-indigo-400 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-indigo-500/20 hover:bg-indigo-500 hover:text-white transition-all"
                          >
                            + Adicionar Insumo
                          </button>
                        </div>
                        <div className="space-y-3">
                           {formData.recipe.length === 0 && (
                             <div className="text-center py-10 bg-white/2 rounded-[32px] border border-dashed border-white/5">
                               <Scale className="mx-auto text-slate-800 mb-2" size={32} />
                               <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">Nenhum insumo vinculado</p>
                             </div>
                           )}
                           {formData.recipe.map((ing: RecipeIngredient) => (
                             <div key={ing.id} className="flex gap-4 items-center bg-white/5 p-4 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
                               <div className="flex-1">
                                 <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1 block">Insumo</label>
                                 <select 
                                   value={ing.inventoryItemId}
                                   onChange={(e) => updateRecipeIngredient(ing.id, 'inventoryItemId', e.target.value)}
                                   className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-xs font-bold text-white focus:outline-none"
                                 >
                                   {inventory.map(item => (
                                     <option key={item.id} value={item.id}>{item.name}</option>
                                   ))}
                                 </select>
                               </div>
                               <div className="w-32">
                                 <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1 block">Quantidade</label>
                                 <div className="relative">
                                   <input 
                                     type="number"
                                     step="0.01"
                                     value={ing.quantity}
                                     onChange={(e) => updateRecipeIngredient(ing.id, 'quantity', parseFloat(e.target.value))}
                                     className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-xs font-bold text-white text-center focus:outline-none"
                                   />
                                   <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-black text-indigo-400 uppercase">
                                     {inventory.find(i => i.id === ing.inventoryItemId)?.unit || 'un'}
                                   </span>
                                 </div>
                               </div>
                               <div className="pt-5">
                                 <button type="button" onClick={() => removeIngredientFromRecipe(ing.id)} className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all">
                                   <Trash2 size={18} />
                                 </button>
                               </div>
                             </div>
                           ))}
                        </div>
                      </div>
                    )}
                    </div>
                  </div>
                )}

                <div className="pt-8 sticky bottom-0 bg-slate-900 border-t border-white/10 mt-10">
                  <button type="submit" className="w-full py-5 bg-white text-slate-900 font-black text-sm uppercase tracking-[0.2em] rounded-2xl shadow-2xl hover:bg-white/90 transition-all active:scale-[0.98]">
                    Salvar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Addon Group Sub-Modal */}
      <AnimatePresence>
        {isAddonModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsAddonModalOpen(false)}
               className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-2xl bg-[#f5f5f5] rounded-[32px] overflow-hidden shadow-2xl font-sans"
            >
              <div className="p-8 border-b border-black/5 flex items-center justify-between">
                <button onClick={() => setIsAddonModalOpen(false)} className="text-slate-900">
                  <ChevronLeft size={24} />
                </button>
                <div className="text-center flex-1">
                  <h3 className="text-xl font-serif text-slate-800 italic">Editar adicional</h3>
                </div>
                <button 
                  onClick={() => {
                    if (confirm('Excluir este grupo?')) {
                      deleteAddonGroup(addonGroupForm.id);
                      setIsAddonModalOpen(false);
                    }
                  }} 
                  className="text-slate-900"
                >
                  <Trash2 size={24} />
                </button>
              </div>

              <div className="p-8 space-y-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
                 <div className="bg-[#e8e4f0] p-6 rounded-xl">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Pergunta/Título</label>
                   <input 
                     type="text"
                     value={addonGroupForm.name}
                     onChange={(e) => setAddonGroupForm({...addonGroupForm, name: e.target.value})}
                     className="w-full bg-transparent py-1 text-2xl font-bold text-slate-800 focus:outline-none uppercase placeholder:text-slate-400"
                     placeholder="SABORES"
                   />
                 </div>

                 <div className="space-y-4">
                    <div className="flex justify-end pr-2">
                       <div className="flex flex-col items-center gap-1 group cursor-pointer">
                         <div className="grid grid-cols-3 gap-0.5 opacity-20 group-hover:opacity-100 transition-opacity">
                            {[...Array(9)].map((_, i) => <div key={i} className="w-1 h-1 bg-slate-900 rounded-full" />)}
                         </div>
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reordenar</span>
                       </div>
                    </div>
                    <div className="space-y-1">
                      {addonGroupForm.options.map((opt: ProductAddon) => (
                        <div key={opt.id} className="flex items-center justify-between p-5 bg-white rounded-xl border-b border-black/5 group hover:bg-slate-50 transition-all">
                           <span className="text-sm font-bold text-slate-800 uppercase tracking-wide">{opt.name}</span>
                           <div className="flex items-center gap-4">
                             {opt.price > 0 && <span className="text-[10px] font-bold text-emerald-600">R$ {opt.price.toFixed(2)}</span>}
                             <button 
                               type="button" 
                               onClick={() => deleteProductAddon(opt.id)}
                               className="opacity-0 group-hover:opacity-100 p-2 text-red-500 transition-opacity"
                             >
                               <Trash2 size={16} />
                             </button>
                             <ChevronRight size={20} className="text-slate-400" />
                           </div>
                        </div>
                      ))}
                    </div>
                    <button 
                      type="button" 
                      onClick={() => {
                        const name = prompt('Nome da opção:');
                        if (name) {
                          const price = parseFloat(prompt('Preço extra (0 se grátis):') || '0');
                          setAddonGroupForm({
                            ...addonGroupForm,
                            options: [...addonGroupForm.options, { id: Date.now().toString(), name, price }]
                          });
                        }
                      }}
                      className="w-full py-8 flex items-center justify-center text-red-800 hover:scale-110 transition-transform"
                    >
                      <Plus size={40} strokeWidth={1} />
                    </button>
                 </div>

                 <div className="space-y-2">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Número de escolhas</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-[#ebebeb] p-3 rounded-lg border border-black/5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Min</label>
                        <input 
                          type="number"
                          value={addonGroupForm.minChoices}
                          onChange={(e) => setAddonGroupForm({...addonGroupForm, minChoices: parseInt(e.target.value)})}
                          className="w-full bg-transparent text-xl font-bold text-slate-800 focus:outline-none"
                        />
                      </div>
                      <div className="bg-[#ebebeb] p-3 rounded-lg border border-black/5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Max</label>
                        <input 
                          type="number"
                          value={addonGroupForm.maxChoices}
                          onChange={(e) => setAddonGroupForm({...addonGroupForm, maxChoices: parseInt(e.target.value)})}
                          className="w-full bg-transparent text-xl font-bold text-slate-800 focus:outline-none"
                        />
                      </div>
                    </div>
                 </div>

                 <div className="space-y-5 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">Obrigatório?</span>
                      <button 
                        type="button"
                        onClick={() => setAddonGroupForm({...addonGroupForm, required: !addonGroupForm.required})}
                        className={`w-12 h-6 rounded-full p-1 transition-colors ${addonGroupForm.required ? 'bg-emerald-500' : 'bg-slate-300'}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${addonGroupForm.required ? 'translate-x-6' : 'translate-x-0'}`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-slate-800">Apenas um por item?*</span>
                        <p className="text-[9px] text-slate-500">*Define Máx: 1</p>
                      </div>
                      <button 
                        type="button"
                        onClick={() => setAddonGroupForm({...addonGroupForm, maxChoices: addonGroupForm.maxChoices === 1 ? 0 : 1})}
                        className={`w-12 h-6 rounded-full p-1 transition-colors ${addonGroupForm.maxChoices === 1 ? 'bg-emerald-500' : 'bg-slate-300'}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${addonGroupForm.maxChoices === 1 ? 'translate-x-6' : 'translate-x-0'}`} />
                      </button>
                    </div>
                 </div>

                 <button 
                   type="button" 
                   onClick={saveAddonGroup}
                   className="w-full py-4 border border-red-800 text-red-800 font-bold text-sm rounded-xl hover:bg-red-800 hover:text-white transition-all mt-4"
                 >
                   Salvar
                 </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}


