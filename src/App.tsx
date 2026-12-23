/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppView, CartItem, Product, Order, ItemStatus, PaymentMethod, DetailedTable, TableOrderItem, ProductAddon, InventoryItem } from './types';
import HomeView from './components/HomeView';
import MenuView from './components/MenuView';
import CartView from './components/CartView';
import LoginView from './components/LoginView';
import ConfirmationView from './components/ConfirmationView';
import TableMapView from './components/TableMapView';
import QRCodeView from './components/QRCodeView';
import OrdersPanelView from './components/OrdersPanelView';
import InventoryView from './components/InventoryView';
import ManagementView from './components/ManagementView';
import SettingsView from './components/SettingsView';
import DigitalMenuView from './components/DigitalMenuView';
import SplitBillView from './components/SplitBillView';
import CheckoutModal from './components/CheckoutModal';
import TableDetailsView from './components/TableDetailsView';
import BottomNavBar from './components/BottomNavBar';
import TopAppBar from './components/TopAppBar';
import { PRODUCTS, INVENTORY } from './constants.tsx';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LOGIN);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INVENTORY);
  const [detailedTables, setDetailedTables] = useState<DetailedTable[]>(() => {
    const initialTables: DetailedTable[] = [];
    for (let i = 1; i <= 15; i++) {
      initialTables.push({
        id: i.toString(),
        number: i < 10 ? `0${i}` : `${i}`,
        status: i === 2 || i === 5 ? 'ocupada' : 'disponivel',
        orders: i === 2 ? [
          { id: '1', productId: '1', name: 'Tambaqui Assado', price: 65, quantity: 1, isDelivered: true },
          { id: '2', productId: '17', name: 'Caipirinha de Jambu', price: 22, quantity: 2, isDelivered: false }
        ] : []
      });
    }
    return initialTables;
  });
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '#8892',
      timestamp: new Date(Date.now() - 15 * 60000),
      status: 'preparando' as const,
      tableNumber: '12',
      items: [
        { product: { name: 'Tambaqui Assado', price: 60, id: '1', description: '', image: '', category: '', isActive: true }, quantity: 2, status: 'preparo' as const },
        { product: { name: 'Farofa Regional', price: 15, id: '2', description: '', image: '', category: '', isActive: true }, quantity: 1, status: 'preparo' as const }
      ],
      total: 135
    },
    {
      id: '#9901',
      timestamp: new Date(Date.now() - 2 * 60000),
      status: 'recebido' as const,
      tableNumber: '05',
      items: [{ product: { name: 'Moqueca de Pirarucu', price: 85, id: '3', description: '', image: '', category: '', isActive: true }, quantity: 1, status: 'preparo' as const }],
      total: 85
    }
  ]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [pixConfig, setPixConfig] = useState<any>(() => {
    const saved = localStorage.getItem('amanhecer_pix_config');
    return saved ? JSON.parse(saved) : { key: 'gleisson1984@gmail.com', merchantName: 'Spartan3DPrint', merchantCity: 'Manaus' };
  });

  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [checkoutOrder, setCheckoutOrder] = useState<Order | null>(null);

  const addToCart = (product: Product, selectedAddons: ProductAddon[] = []) => {
    setCart(prev => {
      const existing = prev.find(item => 
        item.product.id === product.id && 
        JSON.stringify(item.selectedAddons) === JSON.stringify(selectedAddons)
      );
      if (existing) {
        return prev.map(item => 
          (item.product.id === product.id && JSON.stringify(item.selectedAddons) === JSON.stringify(selectedAddons))
            ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1, selectedAddons }];
    });
  };

  const updatePixConfig = (newConfig: any) => {
    setPixConfig(newConfig);
    localStorage.setItem('amanhecer_pix_config', JSON.stringify(newConfig));
  };

  const removeFromCart = (itemKey: string) => {
    setCart(prev => prev.filter(item => `${item.product.id}-${JSON.stringify(item.selectedAddons)}` !== itemKey));
  };

  const updateQuantity = (itemKey: string, delta: number) => {
    setCart(prev => prev.map(item => {
      const currentKey = `${item.product.id}-${JSON.stringify(item.selectedAddons)}`;
      if (currentKey === itemKey) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const subtotal = useMemo(() => cart.reduce((sum, item) => {
    const addonsTotal = item.selectedAddons?.reduce((s, a) => s + a.price, 0) || 0;
    return sum + (item.product.price + addonsTotal) * item.quantity;
  }, 0), [cart]);
  const deliveryFee = 6.00;
  const total = subtotal + deliveryFee;

  const finalizeOrder = () => {
    const newOrder: Order = {
      id: `#${Math.floor(Math.random() * 9000) + 1000}`,
      items: [...cart],
      status: 'recebido',
      timestamp: new Date(),
      total,
      tableNumber: selectedTable || undefined
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setSelectedTable(null);
    setCurrentView(AppView.CONFIRMATION);
  };

  const handleTableSelect = (tableId: string) => {
    setSelectedTable(tableId);
    setCurrentView(AppView.TABLE_DETAILS);
  };

  const addTableItem = (tableId: string, product: Product, selectedAddons: ProductAddon[] = []) => {
    setDetailedTables(prev => prev.map(table => {
      if (table.id === tableId) {
        const addonStr = JSON.stringify(selectedAddons);
        const existing = table.orders.find(o => o.productId === product.id && JSON.stringify(o.selectedAddons) === addonStr);
        
        const addonTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
        const finalUnitPrice = product.price + addonTotal;

        const updatedOrders = existing 
          ? table.orders.map(o => (o.productId === product.id && JSON.stringify(o.selectedAddons) === addonStr) ? { ...o, quantity: o.quantity + 1 } : o)
          : [...table.orders, { 
              id: `${product.id}-${Date.now()}`, 
              productId: product.id,
              name: product.name, 
              price: finalUnitPrice, 
              quantity: 1, 
              isDelivered: false,
              selectedAddons 
            }];
        return {
          ...table,
          status: 'ocupada' as const,
          orders: updatedOrders
        };
      }
      return table;
    }));
  };

  const removeTableItem = (tableId: string, itemId: string) => {
    setDetailedTables(prev => prev.map(table => {
      if (table.id === tableId) {
        const newOrders = table.orders.filter(o => o.id !== itemId);
        return {
          ...table,
          orders: newOrders,
          status: newOrders.length === 0 ? 'disponivel' as const : table.status
        };
      }
      return table;
    }));
  };

  const toggleItemDelivered = (tableId: string, itemId: string) => {
    setDetailedTables(prev => prev.map(table => {
      if (table.id === tableId) {
        return {
          ...table,
          orders: table.orders.map(o => o.id === itemId ? { ...o, isDelivered: !o.isDelivered } : o)
        };
      }
      return table;
    }));
  };

  const updateOrderItemStatus = (orderId: string, itemIndex: number, newStatus: ItemStatus) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const newItems = [...order.items];
        const currentItem = newItems[itemIndex];
        
        // Track delivery data when marked as 'entregue'
        const deliveredAt = newStatus === 'entregue' ? new Date() : undefined;
        const waiterId = newStatus === 'entregue' ? (currentUser?.id || 'garcom_01') : undefined;

        newItems[itemIndex] = { 
          ...currentItem, 
          status: newStatus,
          deliveredAt: deliveredAt || currentItem.deliveredAt,
          waiterId: waiterId || currentItem.waiterId
        };
        return { ...order, items: newItems };
      }
      return order;
    }));
  };

  const handleCheckoutComplete = (paymentMethod: PaymentMethod) => {
    if (!checkoutOrder) return;
    
    // Clear the table in detailedTables if applicable
    if (checkoutOrder.tableId) {
      setDetailedTables(prev => prev.map(t => 
        t.id === checkoutOrder.tableId 
          ? { ...t, status: 'disponivel' as const, orders: [] } 
          : t
      ));
    }

    setOrders(prev => prev.map(order => 
      order.id === checkoutOrder.id 
        ? { ...order, status: 'entregue', paymentMethod } 
        : order
    ));
    setCheckoutOrder(null);
    setCurrentView(AppView.TABLE_MAP);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.LOGIN:
        return <LoginView onLogin={(user) => { setCurrentUser(user); setCurrentView(AppView.HOME); }} />;
      case AppView.HOME:
        return <HomeView onNavigate={setCurrentView} addToCart={addToCart} selectedTable={selectedTable} currentUser={currentUser} products={products} />;
      case AppView.MENU:
        return <MenuView 
          onNavigate={setCurrentView} 
          addToCart={(product, addons) => selectedTable ? addTableItem(selectedTable, product, addons) : addToCart(product, addons)} 
          selectedTable={selectedTable} 
          products={products}
        />;
      case AppView.CART:
        return <CartView 
          cart={cart} 
          updateQuantity={updateQuantity} 
          removeFromCart={removeFromCart} 
          onFinalize={finalizeOrder}
          onNavigate={setCurrentView}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          total={total}
          selectedTable={selectedTable}
        />;
      case AppView.CONFIRMATION:
        return <ConfirmationView onNavigate={setCurrentView} latestOrder={orders[0]} />;
      case AppView.TABLE_MAP:
        return <TableMapView onNavigate={setCurrentView} onSelectTable={handleTableSelect} tables={detailedTables} />;
      case AppView.TABLE_DETAILS:
        const currentTable = detailedTables.find(t => t.id === selectedTable);
        if (!currentTable) return <TableMapView onNavigate={setCurrentView} onSelectTable={handleTableSelect} tables={detailedTables} />;
        return <TableDetailsView 
          table={currentTable}
          onNavigate={setCurrentView}
          onRemoveItem={(itemId) => removeTableItem(currentTable.id, itemId)}
          onToggleDelivered={(itemId) => toggleItemDelivered(currentTable.id, itemId)}
          onSplitBill={() => setCurrentView(AppView.SPLIT_BILL)}
          onCheckout={() => {
            const tableTotal = currentTable.orders.reduce((sum, item) => sum + item.price * item.quantity, 0);
            const totalWithTax = tableTotal * 1.1;
            setCheckoutOrder({
              id: `#MESA-${currentTable.number}`,
              items: currentTable.orders.map(o => ({
                product: { id: o.productId, name: o.name, price: o.price, description: '', image: '', category: '' },
                quantity: o.quantity,
                status: o.isDelivered ? 'entregue' : 'preparo'
              })),
              status: 'pronto',
              timestamp: new Date(),
              total: totalWithTax,
              tableNumber: currentTable.number,
              tableId: currentTable.id
            });
          }}
        />;
      case AppView.QR_CODE:
        return <QRCodeView onNavigate={setCurrentView} />;
      case AppView.ORDERS_PANEL:
        return <OrdersPanelView onNavigate={setCurrentView} orders={orders} onUpdateItemStatus={updateOrderItemStatus} onCheckout={setCheckoutOrder} />;
      case AppView.INVENTORY:
        return <InventoryView 
          onNavigate={setCurrentView} 
          menuProducts={products} 
          onUpdateMenuProducts={setProducts}
          inventory={inventory}
          onUpdateInventory={setInventory}
        />;
      case AppView.MANAGEMENT:
        return <ManagementView onNavigate={setCurrentView} orders={orders} />;
      case AppView.SETTINGS:
        return <SettingsView onNavigate={setCurrentView} pixConfig={pixConfig} onUpdatePix={updatePixConfig} />;
      case AppView.DIGITAL_MENU:
        return <DigitalMenuView onNavigate={setCurrentView} addToCart={addToCart} selectedTable={selectedTable} cartCount={cart.length} products={products} />;
      case AppView.SPLIT_BILL:
        const currentTableForSplit = detailedTables.find(t => t.id === selectedTable);
        if (!currentTableForSplit) return <HomeView onNavigate={setCurrentView} addToCart={addToCart} selectedTable={selectedTable} currentUser={currentUser} products={products} />;
        return <SplitBillView 
          onNavigate={setCurrentView} 
          table={currentTableForSplit} 
          pixConfig={pixConfig} 
          onCheckoutPortion={(amount, name) => {
            setCheckoutOrder({
              id: `#SPLIT-${currentTableForSplit.number}-${name.toUpperCase()}`,
              items: [], // Portions are abstract totals in this mock
              status: 'pronto',
              timestamp: new Date(),
              total: amount,
              tableNumber: currentTableForSplit.number,
              tableId: currentTableForSplit.id
            });
          }}
        />;
      default:
        return <HomeView onNavigate={setCurrentView} addToCart={addToCart} selectedTable={selectedTable} currentUser={currentUser} products={products} />;
    }
  };

  const showNav = currentView !== AppView.LOGIN && currentView !== AppView.CONFIRMATION;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden selection:bg-indigo-500/30">
      {/* Decorative Mesh Gradients */}
      <div className="mesh-gradient top-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/20" />
      <div className="mesh-gradient bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-600/10" />
      
      {showNav && <TopAppBar onNavigate={setCurrentView} currentUser={currentUser} />}
      
      <main className={`relative z-10 ${showNav ? 'pt-16 pb-24 md:pb-0' : ''}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ 
              duration: 0.3, 
              ease: [0.23, 1, 0.32, 1] // Custom cubic-bezier for a more premium "pop"
            }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {checkoutOrder && (
        <CheckoutModal 
          isOpen={!!checkoutOrder}
          onClose={() => setCheckoutOrder(null)}
          orderId={checkoutOrder.id}
          total={checkoutOrder.total}
          pixConfig={pixConfig}
          onComplete={handleCheckoutComplete}
        />
      )}
      
      {showNav && <BottomNavBar currentView={currentView} onNavigate={setCurrentView} role={currentUser?.role} />}
    </div>
  );
}
