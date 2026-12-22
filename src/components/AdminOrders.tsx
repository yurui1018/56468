import { useMemo, useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import { formatDateTime, formatPrice } from '../lib/storage';
import { ORDER_STATUSES, type Order, type OrderStatus } from '../types/market';
import { ConfirmModal } from './ConfirmModal';

interface AdminOrdersProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onDeleteOrder: (orderId: string) => void;
}

const STATUS_SELECT_COLOR: Record<OrderStatus, string> = {
  已完成: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
  處理中: 'border-[#C89B54]/40 bg-[#C89B54]/10 text-[#E9C98A]',
  已取消: 'border-red-500/35 bg-red-500/10 text-red-300',
};

export function AdminOrders({
  orders,
  onUpdateOrderStatus,
  onDeleteOrder,
}: AdminOrdersProps) {
  const [statusFilter, setStatusFilter] = useState<'全部' | OrderStatus>('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [deletingOrder, setDeletingOrder] = useState<Order | null>(null);

  const sortedOrders = useMemo(
    () => [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [orders]
  );

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedOrders.filter((o) => {
      if (statusFilter !== '全部' && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        o.buyerName.toLowerCase().includes(q) ||
        o.itemName.toLowerCase().includes(q)
      );
    });
  }, [sortedOrders, statusFilter, searchQuery]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display text-xl font-semibold text-[#F4EFE4]">交易管理</h2>
        <p className="mt-1 text-sm text-[#8D96A5]">
          檢視系統內所有玩家下單紀錄，可即時調整訂單處理狀態或刪除異常紀錄。
        </p>
      </div>

      {/* Filter & search bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7C8594]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋訂單編號、買家或商品..."
            className="w-full rounded-md border border-white/10 bg-[#12161C] pl-9 pr-3 py-2 text-sm text-[#E6E3DB] placeholder-[#6E7786] focus:border-[#C89B54]/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Orders table */}
      <div className="rounded-lg border border-white/10 forge-surface overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#7D8696]">查無符合篩選條件的交易訂單。</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/8 bg-[#12151B] text-xs font-medium text-[#8D96A5]">
                  <th className="px-5 py-3.5 whitespace-nowrap">訂單編號</th>
                  <th className="px-5 py-3.5 whitespace-nowrap">買家</th>
                  <th className="px-5 py-3.5 whitespace-nowrap">商品與數量</th>
                  <th className="px-5 py-3.5 whitespace-nowrap">幣別</th>
                  <th className="px-5 py-3.5 whitespace-nowrap text-right">金額</th>
                  <th className="px-5 py-3.5 whitespace-nowrap">訂單狀態</th>
                  <th className="px-5 py-3.5 whitespace-nowrap text-right">交易時間</th>
                  <th className="px-5 py-3.5 whitespace-nowrap text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6 text-sm">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="transition-colors hover:bg-white/[0.025]">
                    <td className="px-5 py-3.5 font-mono text-xs text-[#C7CFD9] tabular-nums whitespace-nowrap">
                      {order.orderNumber}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-[#F0ECE2] whitespace-nowrap">
                      {order.buyerName}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-[#E6E3DB]">{order.itemName}</span>
                      <span className="ml-1.5 font-mono text-xs text-[#8D96A5] tabular-nums">
                        x{order.quantity}
                      </span>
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
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <select
                        value={order.status}
                        aria-label={`調整訂單 ${order.orderNumber} 狀態`}
                        onChange={(e) =>
                          onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                        }
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium focus:outline-none cursor-pointer ${STATUS_SELECT_COLOR[order.status]}`}
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st} className="bg-[#12161C] text-[#F0ECE2]">
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs text-[#7D8696] tabular-nums whitespace-nowrap">
                      {formatDateTime(order.createdAt)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setDeletingOrder(order)}
                        aria-label={`刪除訂單 ${order.orderNumber}`}
                        className="inline-flex items-center justify-center rounded-md border border-white/10 bg-[#171C24] p-1.5 text-[#9AA2B1] transition-colors hover:border-red-500/40 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal
        open={!!deletingOrder}
        title="刪除交易紀錄"
        description={`確定要永久刪除訂單「${deletingOrder?.orderNumber ?? ''}」（${deletingOrder?.itemName ?? ''}）嗎？此動作無法復原。`}
        confirmLabel="確認刪除"
        destructive
        onCancel={() => setDeletingOrder(null)}
        onConfirm={() => {
          if (deletingOrder) {
            onDeleteOrder(deletingOrder.id);
            setDeletingOrder(null);
          }
        }}
      />
    </div>
  );
}
