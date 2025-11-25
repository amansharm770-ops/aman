export enum View {
  DASHBOARD = 'DASHBOARD',
  INVENTORY = 'INVENTORY',
  CHAT = 'CHAT',
  SUPPORT = 'SUPPORT'
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  price: number;
  lowStockThreshold: number;
}

export interface SaleRecord {
  id: string;
  date: string;
  amount: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface ShopStats {
  totalSalesToday: number;
  lowStockCount: number;
  customerCount: number;
}