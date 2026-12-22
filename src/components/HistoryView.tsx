import { useMemo, useState } from 'react';
import { Search, ShoppingBag } from 'lucide-react';
import { formatDateTime, formatPrice } from '../lib/storage';
import { ORDER_STATUSES, type Order, type OrderStatus, type Player } from '../types/market';

interface HistoryViewProps {
  player: Player;
  orders: Order[];
  onGoMarket: () => void;
}

const STATUS_STYLE: Record<OrderStatus, string> = {
  已完成: 'text-emerald-400',
  處理中: 'text-[#E5C07B]',
  已取消: 'text-red-400',
};

export function HistoryView({ player, orders, onGoMarket }: HistoryViewProps) {
  const [statusFilter, setStatusFilter] = useState<'全部' | OrderStatus>('全部');
  const [searchQuery, setSearchQuery] = useState('');

  const myOrders = useMemo(() => {
    return orders
      .filter((o) => o.buyerId === player.id)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [orders, player.id]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return myOrders.filter((o) => {
      if (statusFilter !== '全部' && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        o.itemName.toLowerCase().includes(q) ||
        o.itemCategory.toLowerCase().includes(q)
      );
    });
  }, [myOrders, statusFilter, searchQuery]);

  const summary = useMemo(() => {
    const completed = myOrders.filter((o) => o.status !== '已取消');
    const diamondSpent = completed
      .filter((o) => o.currency === 'diamond')
      .reduce((sum, o) => sum + o.totalAmount, 0);
    const twdSpent = completed
      .filter((o) => o.currency === 'twd')
      .reduce((sum, o) => sum + o.totalAmount, 0);
    return { count: myOrders.length, diamondSpent, twdSpent };
  }, [myOrders]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Player order summary metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-white/8 forge-surface p-5">
          <div className="text-xs text-[#8A92A0]">累計訂單筆數</div>
          <div className="mt-2 font-mono text-2xl font-semibold text-[#F4EFE4] tabular-nums">
            {summary.count}
            <span className="ml-1.5 font-sans text-xs font-normal text-[#8A92A0]">筆</span>
          </div>
        </div>
        <div className="rounded-lg border border-white/8 forge-surface p-5">
          <div className="text-xs text-[#8A92A0]">有效藍鑽消費</div>
          <div className="mt-2 font-mono text-2xl font-semibold text-[#93C5FD] tabular-nums">
            {formatPrice(summary.diamondSpent, 'diamond')}
          </div>
        </div>
        <div className="rounded-lg border border-white/8 forge-surface p-5">
          <div className="text-xs text-[#8A92A0]">有效新台幣消費</div>
          <div className="mt-2 font-mono text-2xl font-semibold text-[#E9C98A] tabular-nums">
            {formatPrice(summary.twdSpent, 'twd')}
          </div>
        </div>
      </section>

      {/* Filter & search bar */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-1 overflow-x-auto">
          {(['全部', ...ORDER_STATUSES] as const).map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3.5 py-2 text-sm rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#231E15] text-[#E6C27D] border border-[#C89B54]/40 font-medium'
                    : 'text-[#9AA2B1] border border-transparent hover:text-[#E6E3DB] hover:bg-white/5'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7C8594]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋訂單編號或商品..."
            className="w-full rounded-md border border-white/10 bg-[#12161C] pl-9 pr-3 py-2 text-sm text-[#E6E3DB] placeholder-[#6E7786] focus:border-[#C89B54]/60 focus:outline-none"
          />
        </div>
      </section>

      {/* Orders table */}
      <section className="rounded-lg border border-white/10 forge-surface overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="font-display text-lg text-[#D6D2C9]">目前沒有符合的交易紀錄</p>
            <p className="mt-2 text-sm text-[#8A92A0]">
              前往虛寶市集選購道具後，交易明細將自動同步於此處。
            </p>
            <button
              type="button"
              onClick={onGoMarket}
              className="mt-5 inline-flex items-center gap-2 rounded-md forge-brass-btn px-4 py-2 text-sm font-semibold"
            >
              <ShoppingBag className="h-4 w-4" />
              前往虛寶市集
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/8 bg-[#12151B] text-xs font-medium text-[#8D96A5]">
                  <th className="px-5 py-3.5 whitespace-nowrap">訂單編號</th>
                  <th className="px-5 py-3.5 whitespace-nowrap">購買商品</th>
                  <th className="px-5 py-3.5 whitespace-nowrap text-right">數量</th>
                  <th className="px-5 py-3.5 whitespace-nowrap">付款幣別</th>
                  <th className="px-5 py-3.5 whitespace-nowrap text-right">成交金額</th>
                  <th className="px-5 py-3.5 whitespace-nowrap">狀態</th>
                  <th className="px-5 py-3.5 whitespace-nowrap text-right">交易時間</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6 text-sm">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="transition-colors hover:bg-white/[0.025]">
                    <td className="px-5 py-3.5 font-mono text-xs text-[#C7CFD9] tabular-nums whitespace-nowrap">
                      {order.orderNumber}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="font-medium text-[#F0ECE2]">{order.itemName}</div>
                      <div className="text-xs text-[#7D8696]">{order.itemCategory}</div>
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-[#CBD5E1] tabular-nums">
                      {order.quantity}
                    </td>
                    <td className="px-5 py-3.5 text-[#A7AFBD] whitespace-nowrap">
                      {order.currency === 'diamond' ? '藍鑽' : '新台幣'}
                    </td>
                    <td
                      className={`px-5 py-3.5 text-right font-mono font-semibold tabular-nums whitespace-nowrap ${
                        order.currency === 'diamond' ? 'text-[#93C5FD]' : 'text-[#E9C98A]'
                      }`}
                    >
                      {formatPrice(order.totalAmount, order.currency)}
                    </td>
                    <td className={`px-5 py-3.5 font-medium whitespace-nowrap ${STATUS_STYLE[order.status]}`}>
                      {order.status}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs text-[#8A92A0] tabular-nums whitespace-nowrap">
                      {formatDateTime(order.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
