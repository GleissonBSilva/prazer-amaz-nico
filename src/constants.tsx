import { Product, Table, TableStatus, InventoryItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Tambaqui Assado na Brasa',
    description: 'Costelas de tambaqui selecionadas, assadas na brasa com sal grosso e limão regional. Acompanha farofa de uarini.',
    price: 85.00,
    category: 'Especiais da Casa',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=400',
    tags: ['Mais Pedido', 'Regional'],
    rating: 4.9,
    stock: 12,
    prepTime: '25-35 min',
    serves: '2 pessoas',
    calories: '450 kcal',
    isActive: true,
    addonGroups: [
      {
        id: 'g1',
        name: 'Adicionais',
        minChoices: 0,
        maxChoices: 3,
        required: false,
        options: [
          { id: 'a1', name: 'Arroz Branco Extra', price: 10.00 },
          { id: 'a2', name: 'Maionese Regional', price: 5.00 },
          { id: 'a3', name: 'Farofa Especial', price: 8.00 }
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'Açaí Tradicional com Peixe',
    description: 'Açaí puro (sem açúcar), acompanhado de farinha de mandioca e peixe frito crocante.',
    price: 45.00,
    category: 'Especiais da Casa',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=400',
    tags: ['Tradicional'],
    rating: 4.8,
    prepTime: '40 min',
    serves: '1-2 pessoas',
    isActive: true,
  },
  {
    id: '3',
    name: 'Tacacá da Amazônia',
    description: 'Caldo de tucupi, jambu (erva que amortece a boca), goma de mandioca e camarões secos.',
    price: 32.00,
    category: 'Sopas & Caldos',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400',
    tags: ['Pimentinha', 'Clássico'],
    rating: 5.0,
    prepTime: '15 min',
    serves: 'Individual',
    calories: '180 kcal',
    isActive: true,
  },
  {
    id: '4',
    name: 'Suco de Cupuaçu Cremoso',
    description: 'Fruta colhida na região, batida na hora. Intenso, cremoso e refrescante.',
    price: 18.00,
    category: 'Bebidas Naturais',
    image: 'https://images.unsplash.com/photo-1544145945-f904253db0ad?auto=format&fit=crop&q=80&w=400',
    tags: ['Natural'],
    rating: 4.7,
    prepTime: '5-8 min',
    serves: '300ml',
    calories: '145 kcal',
    isActive: true,
    addonGroups: [
      {
        id: 'g3',
        name: 'SABORES',
        minChoices: 0,
        maxChoices: 1,
        required: false,
        options: [
          { id: 's1', name: 'ABACAXI', price: 0 },
          { id: 's2', name: 'GRAVIOLA', price: 0 },
          { id: 's3', name: 'CUPUACU', price: 0 },
          { id: 's4', name: 'TAPEREBÁ', price: 0 },
          { id: 's5', name: 'CAJÚ', price: 0 },
          { id: 's6', name: 'ACEROLA', price: 0 },
          { id: 's7', name: 'GENIPAPO', price: 0 },
          { id: 's8', name: 'MARACUJÁ', price: 0 },
          { id: 's9', name: 'GOIABA', price: 0 }
        ]
      }
    ]
  },
  {
    id: '5',
    name: 'Tapioca de Tucumã (X-Caboquinho)',
    description: 'A famosa tapioca recheada com lascas de tucumã, queijo coalho e banana pacovã.',
    price: 24.00,
    category: 'Café da Manhã',
    image: 'https://images.unsplash.com/photo-1589113803631-c99000a6f874?auto=format&fit=crop&q=80&w=400',
    tags: ['Mais Vendido'],
    rating: 4.9,
    stock: 30,
    prepTime: '12 min',
    serves: 'Individual',
    isActive: true,
    addonGroups: [
      {
        id: 'g2',
        name: 'Acompanhamentos',
        minChoices: 0,
        maxChoices: 2,
        required: false,
        options: [
          { id: 'a4', name: 'Ovo Frito', price: 4.00 },
          { id: 'a5', name: 'Presunto', price: 5.00 },
          { id: 'a6', name: 'Mel de Abelha', price: 3.00 }
        ]
      }
    ]
  },
  {
    id: '6',
    name: 'Bolinho de Pirarucu',
    description: 'Seis unidades de bolinhos crocantes feitos com massa de macaxeira e bacalhau da Amazônia.',
    price: 38.00,
    category: 'Entradas',
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=400',
    tags: ['Crocante'],
    rating: 4.6,
    prepTime: '18 min',
    serves: 'Petisco (6 un)',
    calories: '320 kcal',
    isActive: true,
  }
];

export const TABLES: Table[] = [
  { id: '01', capacity: 4, status: TableStatus.FREE },
  { id: '02', capacity: 2, status: TableStatus.OCCUPIED, waitingTime: '45m', seatedCount: '2/2' },
  { id: '03', capacity: 6, status: TableStatus.OCCUPIED, waitingTime: '1h 20m', seatedCount: '6/6' },
  { id: '04', capacity: 4, status: TableStatus.PAYMENT, waitingTime: 'Aguardando', seatedCount: '4/4' },
  { id: '05', capacity: 2, status: TableStatus.FREE },
  { id: '06', capacity: 8, status: TableStatus.FREE },
  { id: '07', capacity: 4, status: TableStatus.OCCUPIED, waitingTime: '15m', seatedCount: '3/4' },
];

export const INVENTORY: InventoryItem[] = [
  {
    id: '1',
    name: 'Polpa de Açai Especial',
    sku: 'ACA-001',
    category: 'Frutas',
    quantity: 45,
    unit: 'kg',
    price: 32.50,
    stockStatus: 'bom',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFv3GPrwU41MAOURFhPvRTNma6GR66H0dyRpsO-UuxibHoJztVybyzvuCd3huqBDxvf8sFYQ9T5h4TaE8xIjxWhQYjmJ1gFH90QlYxjX7UFLZdMex9lmRHU_ykgsMveSOLkuKOfVip2MF2vFJQamk-ko0aEnpjucMNkaJ_unMYFEmrp5KABG1S5m6Dp5-cA815O5rvjao7t1KZwYMwrRobDaGG9nAyep-QQwE11Xz41_5-27GUi9R0AyQR_6bLxTtqs6DDsEM4e7Ie',
  },
  {
    id: '2',
    name: 'Goma de Tapioca',
    sku: 'TAP-002',
    category: 'Secos',
    quantity: 5,
    unit: 'kg',
    price: 12.00,
    stockStatus: 'baixo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDithzzY5qIWaHnLqme8KNa_kC7sgrTQO7Qfdy8gbkJT65Q1RHKCHc5z_L6gvA5JP4fzW06A1X62yANIl_IakQxPYfVKGMsCmYmXZw1g0Ch0FaH18Ksy6NoRoBoW4e4dP6nJXOMOKaikM2y6upChUpG2u4g_RFzsS5UANHEjbsdGeofHwvPEw8IcgfkpzfGIpwqGyDx_5MNHwsBd4FrhRobQ8krSfvOYCNgNjRDdKBiRDsxBKstuk8wEL5gsR_uPP57B5AztLNP7VeA',
  }
];
