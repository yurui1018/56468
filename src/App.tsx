/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Diamond,
  History,
  Menu,
  Package,
  RotateCcw,
  ShoppingBag,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { AdminItems } from './components/AdminItems';
import { AdminOrders } from './components/AdminOrders';
import { AdminOverview } from './components/AdminOverview';
import { AdminUsers } from './components/AdminUsers';
import { ConfirmModal } from './components/ConfirmModal';
import { HistoryView } from './components/HistoryView';
import { PurchaseModal } from './components/PurchaseModal';
import { StorefrontView } from './components/StorefrontView';
import { TopUpView } from './components/TopUpView';
import {
  formatNumber,
  formatPrice,
  generateId,
  generateOrderNumber,
  loadState,
  resetState,
  saveState,
} from './lib/storage';
import type {
  ActiveRoute,
  AppState,
  CurrencyType,
  MarketItem,
  Order,
  OrderStatus,
  Player,
  TopUpRecord,
} from './types/market';

interface NavItem {
  route: ActiveRoute;
  label: string;
  icon: typeof ShoppingBag;
}

const FRONT_NAV: NavItem[] = [
  { route: 'market', label: '虛寶市集', icon: ShoppingBag },
  { route: 'topup', label: '模擬儲值', icon: Wallet },
  { route: 'history', label: '交易紀錄', icon: History },
];

const ADMIN_NAV: NavItem[] = [
  { route: 'admin-overview', label: '金額總覽', icon: BarChart3 },
  { route: 'admin-users', label: '使用者管理', icon: Users },
  { route: 'admin-orders', label: '交易管理', icon: ClipboardList },
  { route: 'admin-items', label: '虛寶管理', icon: Package },
];

const ROUTE_META: Record<ActiveRoute, { group: string; title: string }> = {
  market: { group: '前台', title: '虛寶市集' },
  topup: { group: '前台', title: '模擬儲值' },
  history: { group: '前台', title: '交易紀錄' },
  'admin-overview': { group: '後台管理', title: '金額總覽' },
  'admin-users': { group: '後台管理', title: '使用者管理' },
  'admin-orders': { group: '後台管理', title: '交易管理' },
  'admin-items': { group: '後台管理', title: '虛寶管理' },
};

function BrandCrest() {
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id="crest-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f4d793" />
          <stop offset="55%" stopColor="#c89b54" />
          <stop offset="100%" stopColor="#7a5a26" />
        </linearGradient>
      </defs>
      <path
        d="M18 3 L31 8 L29 21 C27.5 27.5 23 31.5 18 33.5 C13 31.5 8.5 27.5 7 21 L5 8 Z"
        fill="#151921"
        stroke="url(#crest-gold)"
        strokeWidth="1.8"
      />
      <path
        d="M18 9 L20.4 16.5 L26 16.5 L21.4 20.5 L18 27 L14.6 20.5 L10 16.5 L15.6 16.5 Z"
        fill="url(#crest-gold)"
        opacity="0.92"
      />
      <circle cx="18" cy="18.2" r="2.1" fill="#151921" />
    </svg>
  );
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>('market');
  const [selectedItem, setSelectedItem] = useState<MarketItem | null>(null);
  const [topUpCurrencySeed, setTopUpCurrencySeed] = useState<CurrencyType>('diamond');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; id: number } | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const currentPlayer = useMemo<Player>(() => {
    return state.players.find((p) => p.id === state.currentPlayerId) ?? state.players[0];
  }, [state.players, state.currentPlayerId]);

  function notify(message: string) {
    setToast({ message, id: Date.now() });
  }

  function navigate(route: ActiveRoute) {
    setActiveRoute(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Front-end actions
  function handleTopUp(currency: CurrencyType, amount: number) {
    const newRecord: TopUpRecord = {
      id: generateId('topup'),
      playerId: currentPlayer.id,
      playerName: currentPlayer.name,
      currency,
      amount,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      players: prev.players.map((p) =>
        p.id === currentPlayer.id
          ? {
              ...p,
              diamondBalance:
                currency === 'diamond' ? p.diamondBalance + amount : p.diamondBalance,
              twdBalance: currency === 'twd' ? p.twdBalance + amount : p.twdBalance,
            }
          : p
      ),
      topUps: [newRecord, ...prev.topUps],
    }));
    notify(`已成功為「${currentPlayer.name}」模擬儲值 ${formatPrice(amount, currency)}。`);
  }

  function handleConfirmPurchase(item: MarketItem, quantity: number, currency: CurrencyType) {
    const unitPrice = currency === 'diamond' ? item.diamondPrice : item.twdPrice;
    const totalAmount = unitPrice * quantity;
    const currentBalance =
      currency === 'diamond' ? currentPlayer.diamondBalance : currentPlayer.twdBalance;

    if (currentBalance < totalAmount) {
      notify('餘額不足，請先進行模擬儲值。');
      return;
    }

    const order: Order = {
      id: generateId('order'),
      orderNumber: generateOrderNumber(),
      buyerId: currentPlayer.id,
      buyerName: currentPlayer.name,
      itemId: item.id,
      itemName: item.name,
      itemCategory: item.category,
      quantity,
      unitPrice,
      totalAmount,
      currency,
      status: '已完成',
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      players: prev.players.map((p) =>
        p.id === currentPlayer.id
          ? {
              ...p,
              diamondBalance:
                currency === 'diamond' ? p.diamondBalance - totalAmount : p.diamondBalance,
              twdBalance: currency === 'twd' ? p.twdBalance - totalAmount : p.twdBalance,
            }
          : p
      ),
      orders: [order, ...prev.orders],
    }));

    setSelectedItem(null);
    notify(`購買成功！已購入 ${item.name} x${quantity}，扣除 ${formatPrice(totalAmount, currency)}。`);
  }

  // Admin: users
  function handleCreatePlayer(payload: {
    name: string;
    roleTitle: string;
    diamondBalance: number;
    twdBalance: number;
  }) {
    const nextSeq = 1001 + state.players.length;
    const newPlayer: Player = {
      id: generateId('player'),
      accountCode: `M-${nextSeq}`,
      name: payload.name,
      roleTitle: payload.roleTitle,
      diamondBalance: payload.diamondBalance,
      twdBalance: payload.twdBalance,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      players: [...prev.players, newPlayer],
    }));
    notify(`已新增測試玩家「${newPlayer.name}」。`);
  }

  function handleUpdatePlayerBalances(
    playerId: string,
    diamondBalance: number,
    twdBalance: number
  ) {
    const target = state.players.find((p) => p.id === playerId);
    setState((prev) => ({
      ...prev,
      players: prev.players.map((p) =>
        p.id === playerId ? { ...p, diamondBalance, twdBalance } : p
      ),
    }));
    if (target) {
      notify(`已更新「${target.name}」帳戶餘額。`);
    }
  }

  function handleSwitchCurrentPlayer(playerId: string) {
    const target = state.players.find((p) => p.id === playerId);
    if (!target) return;
    setState((prev) => ({ ...prev, currentPlayerId: playerId }));
    notify(`已切換登入玩家為「${target.name}」。`);
  }

  function handleDeletePlayer(playerId: string) {
    if (state.players.length <= 1) return;
    const target = state.players.find((p) => p.id === playerId);
    setState((prev) => {
      const remaining = prev.players.filter((p) => p.id !== playerId);
      const nextCurrent =
        prev.currentPlayerId === playerId ? remaining[0].id : prev.currentPlayerId;
      return {
        ...prev,
        players: remaining,
        currentPlayerId: nextCurrent,
      };
    });
    if (target) {
      notify(`已刪除玩家「${target.name}」。`);
    }
  }

  // Admin: orders
  function handleUpdateOrderStatus(orderId: string, status: OrderStatus) {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
    notify(`訂單狀態已更新為「${status}」。`);
  }

  function handleDeleteOrder(orderId: string) {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.filter((o) => o.id !== orderId),
    }));
    notify('已刪除該筆交易紀錄。');
  }

  // Admin: items
  function handleCreateItem(payload: Omit<MarketItem, 'id' | 'code' | 'createdAt'>) {
    const catPrefix: Record<MarketItem['category'], string> = {
      貨幣: 'CUR',
      武器: 'WPN',
      防具: 'ARM',
      卷軸: 'SCR',
      消耗品: 'CON',
    };
    const count = String(state.items.length + 1).padStart(2, '0');
    const newItem: MarketItem = {
      ...payload,
      id: generateId('item'),
      code: `AD-${catPrefix[payload.category]}-${count}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      items: [newItem, ...prev.items],
    }));
    notify(`已新增虛寶「${newItem.name}」。`);
  }

  function handleUpdateItem(updated: MarketItem) {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === updated.id ? updated : item)),
    }));
    notify(`已儲存「${updated.name}」的商品設定。`);
  }

  function handleToggleItemListed(itemId: string) {
    const target = state.items.find((i) => i.id === itemId);
    setState((prev) => ({
      ...prev,
      items: prev.items.map((i) =>
        i.id === itemId ? { ...i, isListed: !i.isListed } : i
      ),
    }));
    if (target) {
      notify(`「${target.name}」已切換為${target.isListed ? '下架' : '上架中'}。`);
    }
  }

  function handleDeleteItem(itemId: string) {
    const target = state.items.find((i) => i.id === itemId);
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i.id !== itemId),
    }));
    if (target) {
      notify(`已刪除商品「${target.name}」。`);
    }
  }

  // Reset localStorage to defaults
  function handleConfirmReset() {
    const fresh = resetState();
    setState(fresh);
    setResetModalOpen(false);
    setActiveRoute('market');
    notify('已重置為預設的 12 項虛寶、會員與交易資料。');
  }

  const currentMeta = ROUTE_META[activeRoute];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#0E1116] border-r border-white/8">
      <div>
        {/* Brand mark */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/8">
          <button
            type="button"
            onClick={() => navigate('market')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0"
          >
            <BrandCrest />
            <div>
              <div className="font-display text-base font-semibold tracking-wider text-[#F4EFE4]">
                亞丁交易所
              </div>
              <div className="text-[11px] text-[#7D8696]">天堂虛寶交易系統</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="關閉側邊選單"
            className="lg:hidden rounded p-1.5 text-[#8A92A0] hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation sections */}
        <nav className="px-3 py-5 space-y-6" aria-label="主要功能選單">
          <div>
            <div className="px-3 mb-2 text-xs font-medium text-[#757E8F]">前台功能</div>
            <ul className="space-y-1">
              {FRONT_NAV.map((item) => {
                const Icon = item.icon;
                const active = activeRoute === item.route;
                return (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => navigate(item.route)}
                      className={`w-full flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#211C14] text-[#E9C98A] border border-[#C89B54]/30 font-medium'
                          : 'text-[#A2AAB8] border border-transparent hover:bg-white/[0.04] hover:text-[#F0ECE2]'
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#E0B872]' : 'text-[#7C8594]'}`} />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pt-5 border-t border-white/6">
            <div className="px-3 mb-2 text-xs font-medium text-[#757E8F]">後台管理</div>
            <ul className="space-y-1">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active = activeRoute === item.route;
                return (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => navigate(item.route)}
                      className={`w-full flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#211C14] text-[#E9C98A] border border-[#C89B54]/30 font-medium'
                          : 'text-[#A2AAB8] border border-transparent hover:bg-white/[0.04] hover:text-[#F0ECE2]'
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#E0B872]' : 'text-[#7C8594]'}`} />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>

      {/* Bottom reset data utility */}
      <div className="p-4 border-t border-white/8 space-y-2.5">
        <button
          type="button"
          onClick={() => setResetModalOpen(true)}
          className="w-full flex items-center justify-center gap-2 rounded-md border border-white/10 bg-[#141820] px-3 py-2 text-xs font-medium text-[#B2BAC7] transition-colors hover:border-[#C89B54]/40 hover:text-[#E9C98A] whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          重置為預設資料
        </button>
        <p className="text-center text-[11px] text-[#666F7E]">
          所有變動即時儲存於 localStorage
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#0B0D10] text-[#E6E3DB]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-black/70 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside className="w-64 max-w-[82vw] h-full" onClick={(e) => e.stopPropagation()}>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main workspace column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top workspace header */}
        <header className="sticky top-0 z-30 h-16 border-b border-white/8 bg-[#0C0F14]/95 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="開啟功能選單"
              className="lg:hidden rounded-md border border-white/10 bg-[#151921] p-2 text-[#C7CFD9] hover:text-white shrink-0"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-[#7D8696] whitespace-nowrap">
                {currentMeta.group}
              </span>
              <span className="hidden sm:inline text-[#4E5766]" aria-hidden="true">
                /
              </span>
              <h1 className="font-display text-base sm:text-lg font-semibold text-[#F4EFE4] truncate">
                {currentMeta.title}
              </h1>
            </div>
          </div>

          {/* Right player dual-currency balance & switcher */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <div className="hidden md:flex items-center gap-4 font-mono text-xs sm:text-sm tabular-nums">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <Diamond className="h-3.5 w-3.5 text-[#5B9CF6]" />
                <span className="font-semibold text-[#93C5FD]">
                  {formatNumber(currentPlayer.diamondBalance)}
                </span>
              </div>
              <span className="text-white/15" aria-hidden="true">
                |
              </span>
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <Wallet className="h-3.5 w-3.5 text-[#E0B872]" />
                <span className="font-semibold text-[#E9C98A]">
                  NT$ {formatNumber(currentPlayer.twdBalance)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="active-player-select" className="sr-only">
                切換登入玩家
              </label>
              <select
                id="active-player-select"
                value={currentPlayer.id}
                onChange={(e) => handleSwitchCurrentPlayer(e.target.value)}
                className="rounded-md border border-[#C89B54]/30 bg-[#151921] px-2.5 py-1.5 text-xs sm:text-sm font-medium text-[#F4EFE4] focus:border-[#C89B54] focus:outline-none cursor-pointer max-w-[140px] sm:max-w-[180px]"
              >
                {state.players.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#12161C] text-[#F0ECE2]">
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </header>

        {/* Compact mobile balance bar */}
        <div className="md:hidden border-b border-white/8 bg-[#101318] px-4 py-2 flex items-center justify-between text-xs font-mono tabular-nums">
          <div className="flex items-center gap-1.5 text-[#93C5FD]">
            <Diamond className="h-3.5 w-3.5 text-[#5B9CF6]" />
            <span>{formatNumber(currentPlayer.diamondBalance)} 藍鑽</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#E9C98A]">
            <Wallet className="h-3.5 w-3.5 text-[#E0B872]" />
            <span>NT$ {formatNumber(currentPlayer.twdBalance)}</span>
          </div>
        </div>

        {/* Main content viewport */}
        <main className="flex-1 w-full max-w-[1380px] mx-auto px-4 sm:px-8 py-6 sm:py-8">
          {activeRoute === 'market' && (
            <StorefrontView
              items={state.items}
              onSelectItem={(item) => setSelectedItem(item)}
              onNavigateTopUp={() => navigate('topup')}
            />
          )}

          {activeRoute === 'topup' && (
            <TopUpView
              key={topUpCurrencySeed}
              player={currentPlayer}
              topUps={state.topUps}
              initialCurrency={topUpCurrencySeed}
              onTopUp={handleTopUp}
            />
          )}

          {activeRoute === 'history' && (
            <HistoryView
              player={currentPlayer}
              orders={state.orders}
              onGoMarket={() => navigate('market')}
            />
          )}

          {activeRoute === 'admin-overview' && (
            <AdminOverview
              players={state.players}
              items={state.items}
              orders={state.orders}
              onNavigateOrders={() => navigate('admin-orders')}
            />
          )}

          {activeRoute === 'admin-users' && (
            <AdminUsers
              players={state.players}
              currentPlayerId={currentPlayer.id}
              orders={state.orders}
              onCreatePlayer={handleCreatePlayer}
              onUpdatePlayerBalances={handleUpdatePlayerBalances}
              onSwitchCurrentPlayer={handleSwitchCurrentPlayer}
              onDeletePlayer={handleDeletePlayer}
            />
          )}

          {activeRoute === 'admin-orders' && (
            <AdminOrders
              orders={state.orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onDeleteOrder={handleDeleteOrder}
            />
          )}

          {activeRoute === 'admin-items' && (
            <AdminItems
              items={state.items}
              onCreateItem={handleCreateItem}
              onUpdateItem={handleUpdateItem}
              onToggleItemListed={handleToggleItemListed}
              onDeleteItem={handleDeleteItem}
            />
          )}
        </main>
      </div>

      {/* Purchase modal */}
      <PurchaseModal
        item={selectedItem}
        player={currentPlayer}
        onClose={() => setSelectedItem(null)}
        onConfirmPurchase={handleConfirmPurchase}
        onGoToTopUp={(currency) => {
          setTopUpCurrencySeed(currency);
          setSelectedItem(null);
          navigate('topup');
        }}
      />

      {/* Reset localStorage confirm modal */}
      <ConfirmModal
        open={resetModalOpen}
        title="重置為預設資料"
        description="確定要清除所有自訂商品、測試玩家、餘額異動與交易紀錄，並還原成系統預設資料（12 項經典虛寶、3 位測試玩家與初始訂單）嗎？"
        confirmLabel="確認重置"
        destructive
        onCancel={() => setResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />

      {/* Toast notification */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-lg border border-[#C89B54]/40 bg-[#151921]/95 px-4 py-3 text-sm text-[#F4EFE4] shadow-2xl backdrop-blur-sm animate-fade-in"
        >
          <CheckCircle2 className="h-4 w-4 text-[#E0B872] shrink-0" />
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="關閉提示"
            className="ml-1 rounded p-0.5 text-[#8A92A0] hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
