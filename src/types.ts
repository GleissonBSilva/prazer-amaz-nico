/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Notification = {
  id: string;
  type: 'stock' | 'order' | 'system';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
};

export type UserRole = 'admin' | 'waiter' | 'chef';

export enum AppView {
  LOGIN = 'login',
  HOME = 'home',
  MENU = 'menu',
  CART = 'cart',
  CONFIRMATION = 'confirmation',
  TABLE_MAP = 'table_map',
  QR_CODE = 'qr_code',
  ORDERS_PANEL = 'orders_panel',
  INVENTORY = 'inventory',
  PROFILE = 'profile',
  MANAGEMENT = 'management',
  SETTINGS = 'settings',
  DIGITAL_MENU = 'digital_menu',
  SPLIT_BILL = 'split_bill',
  TABLE_DETAILS = 'table_details',
}

export type ProductAddon = {
  id: string;
  name: string;
  price: number;
};

export type AddonGroup = {
  id: string;
  name: string;
  minChoices: number;
  maxChoices: number;
  required: boolean;
  options: ProductAddon[];
};

export type RecipeIngredient = {
  id: string;
  inventoryItemId: string;
  quantity: number;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isActive: boolean;
  printTitle?: string;
  tags?: string[];
  rating?: number;
  unit?: string;
  sku?: string;
  stock?: number;
  prepTime?: string;
  serves?: string;
  calories?: string;
  addonGroups?: AddonGroup[];
  recipe?: RecipeIngredient[];
};

export type ItemStatus = 'preparo' | 'entregue';

export type CartItem = {
  product: Product;
  quantity: number;
  status?: ItemStatus;
  deliveredAt?: Date;
  waiterId?: string;
  selectedAddons?: ProductAddon[];
};

export type OrderStatus = 'recebido' | 'preparando' | 'pronto' | 'entregue' | 'cancelado';

export type PaymentMethod = 'credit' | 'debit' | 'pix';

export type Order = {
  id: string;
  items: CartItem[];
  status: OrderStatus;
  timestamp: Date;
  tableId?: string;
  tableNumber?: string;
  total: number;
  paymentMethod?: PaymentMethod;
};

export type PaymentStatus = 'pending' | 'processing' | 'completed';

export type SplitPortion = {
  id: string;
  amount: number;
  customerName: string;
  status: PaymentStatus;
};

export type PixConfig = {
  key: string;
  merchantName: string;
  merchantCity: string;
};

export enum TableStatus {
  FREE = 'livre',
  OCCUPIED = 'ocupada',
  PAYMENT = 'pagamento',
}

export type Table = {
  id: string;
  capacity: number;
  status: TableStatus;
  waitingTime?: string;
  seatedCount?: string;
};

export type TableOrderItem = {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  isDelivered: boolean;
  selectedAddons?: ProductAddon[];
};

export type DetailedTableStatus = 'disponivel' | 'ocupada' | 'fechamento';

export type DetailedTable = {
  id: string;
  number: string;
  status: DetailedTableStatus;
  orders: TableOrderItem[];
};

export type InventoryItem = {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  unit: string;
  price: number;
  stockStatus: 'bom' | 'baixo' | 'esgotado';
  image: string;
};
