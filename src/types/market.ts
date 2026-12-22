export type ItemCategory = '貨幣' | '武器' | '防具' | '卷軸' | '消耗品';

export type CurrencyType = 'diamond' | 'twd';

export type OrderStatus = '已完成' | '處理中' | '已取消';

export type ItemIconKey =
  | 'blue_diamond'
  | 'adena_coin'
  | 'weapon_scroll'
  | 'armor_scroll'
  | 'blessed_weapon_scroll'
  | 'thunder_sword'
  | 'tsurugi_sword'
  | 'magic_cloak'
  | 'strength_ring'
  | 'polymorph_ring'
  | 'ancient_potion'
  | 'sacred_stone'
  | 'custom_blade'
  | 'custom_shield'
  | 'custom_gem'
  | 'custom_scroll'
  | 'custom_potion';

export type ActiveRoute =
  | 'market'
  | 'topup'
  | 'history'
  | 'admin-overview'
  | 'admin-users'
  | 'admin-orders'
  | 'admin-items';

export interface MarketItem {
  id: string;
  code: string;
  name: string;
  category: ItemCategory;
  description: string;
  stats: string;
  classLimit: string;
  diamondPrice: number;
  twdPrice: number;
  iconKey: ItemIconKey;
  imageUrl?: string;
  isListed: boolean;
  rarityLabel?: string;
  createdAt: string;
}

export interface Player {
  id: string;
  accountCode: string;
  name: string;
  roleTitle: string;
  diamondBalance: number;
  twdBalance: number;
  createdAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  buyerId: string;
  buyerName: string;
  itemId: string;
  itemName: string;
  itemCategory: ItemCategory;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  currency: CurrencyType;
  status: OrderStatus;
  createdAt: string;
}

export interface TopUpRecord {
  id: string;
  playerId: string;
  playerName: string;
  currency: CurrencyType;
  amount: number;
  createdAt: string;
}

export interface AppState {
  version: number;
  currentPlayerId: string;
  players: Player[];
  items: MarketItem[];
  orders: Order[];
  topUps: TopUpRecord[];
}

export const ITEM_CATEGORIES: ItemCategory[] = ['貨幣', '武器', '防具', '卷軸', '消耗品'];
export const ORDER_STATUSES: OrderStatus[] = ['已完成', '處理中', '已取消'];

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_aden_market_1797928827591.jpg';
