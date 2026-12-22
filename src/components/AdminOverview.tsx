import { useMemo } from 'react';
import { BarChart3, Diamond, Package, Users, Wallet } from 'lucide-react';
import { formatDateTime, formatNumber, formatPrice } from '../lib/storage';
import type { MarketItem, Order, Player } from '../types/market';

interface AdminOverviewProps {
  players: Player[];
  items: MarketItem[];
  orders: Order[];
  onNavigateOrders: () => void;
}

export function AdminOverview({
  players,
  items,
  orders,
  onNavigateOrders,
}: AdminOverviewProps) {
  const metrics = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== '已取消');
    const completedOrders = orders.filter((o) => o.status === '已完成');
    const pendingOrders = orders.filter((o) => o.status === '處理中');
    const cancelledOrders = orders.filter((o) => o.status === '已取消');

    const totalDiamondVolume = validOrders
      .filter((o) => o.currency === 'diamond')
      .reduce((sum, o) => sum + o.totalAmount, 0);

    const totalTwdRevenue = validOrders
      .filter((o) => o.currency === 'twd')
      .reduce((sum, o) => sum + o.totalAmount, 0);

    const totalPlayerDiamonds = players.reduce((sum, p) => sum + p.diamondBalance, 0);
    const totalPlayerTwd = players.reduce((sum, p) => sum + p.twdBalance, 0);

    // Aggregate popular items from non-cancelled orders
    const itemMap = new Map<
      string,
      {
        itemId: string;
        itemName: string;
        category: string;
        unitsSold: number;
        orderCount: number;
        diamondAmount: number;
        twdAmount: number;
      }
    >();

    for (const order of validOrders) {
      const existing = itemMap.get(order.itemId) ?? {
        itemId: order.itemId,
        itemName: order.itemName,
        category: order.itemCategory,
        unitsSold: 0,
        orderCount: 0,
        diamondAmount: 0,
        twdAmount: 0,
      };
      existing.unitsSold += order.quantity;
      existing.orderCount += 1;
      if (order.currency === 'diamond') {
        existing.diamondAmount += order.totalAmount;
      } else {
        existing.twdAmount += order.totalAmount;
      }
      itemMap.set(order.itemId, existing);
    }

    const ranking = Array.from(itemMap.values()).sort(
      (a, b) => b.unitsSold - a.unitsSold || b.orderCount - a.orderCount
    );
    const maxUnits = ranking[0]?.unitsSold || 1;

    const diamondOrderCount = validOrders.filter((o) => o.currency === 'diamond').length;
    const twdOrderCount = validOrders.filter((o) => o.currency === 'twd').length;
    const validCount = validOrders.length || 1;

    return {
      totalOrders: orders.length,
      completedCount: completedOrders.length,
      pendingCount: pendingOrders.length,
      cancelledCount: cancelledOrders.length,
      totalDiamondVolume,
      totalTwdRevenue,
      totalPlayerDiamonds,
      totalPlayerTwd,
      listedItemsCount: items.filter((i) => i.isListed).length,
      ranking,
      maxUnits,
      diamondRatio: Math.round((diamondOrderCount / validCount) * 100),
      twdRatio: Math.round((twdOrderCount / validCount) * 100),
    };
  }, [players, items, orders]);

  const recentOrders = useMemo(
    () =>
      [...orders]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 6),
    [orders]
  );

  const totalOrderDenom = metrics.totalOrders || 1;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* KPI cards row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="rounded-lg border border-white/10 forge-surface p-5">
          <div className="flex items-center justify-between text-xs text-[#8D96A5]">
            <span>系統總交易筆數</span>
            <BarChart3 className="h-4 w-4 text-[#C89B54]" />
          </div>
          <div className="mt-3 font-mono text-2xl font-semibold text-[#F4EFE4] tabular-nums">
            {formatNumber(metrics.totalOrders)}
            <span className="ml-1.5 font-sans text-xs font-normal text-[#8A92A0]">筆</span>
          </div>
          <div className="mt-2 text-xs text-[#7D8696] tabular-nums">
            已完成 {metrics.completedCount} · 處理中 {metrics.pendingCount}
          </div>
        </div>

        <div className="rounded-lg border border-[#5B9CF6]/20 forge-surface p-5">
          <div className="flex items-center justify-between text-xs text-[#8D96A5]">
            <span>藍鑽總流通額</span>
            <Diamond className="h-4 w-4 text-[#5B9CF6]" />
          </div>
          <div className="mt-3 font-mono text-2xl font-semibold text-[#93C5FD] tabular-nums">
            {formatNumber(metrics.totalDiamondVolume)}
          </div>
          <div className="mt-2 text-xs text-[#7D8696] tabular-nums">
            會員總餘額 {formatNumber(metrics.totalPlayerDiamonds)} 藍鑽
          </div>
        </div>

        <div className="rounded-lg border border-[#C89B54]/25 forge-surface p-5">
          <div className="flex items-center justify-between text-xs text-[#8D96A5]">
            <span>新台幣總成交額</span>
            <Wallet className="h-4 w-4 text-[#E0B872]" />
          </div>
          <div className="mt-3 font-mono text-2xl font-semibold text-[#E9C98A] tabular-nums">
            NT$ {formatNumber(metrics.totalTwdRevenue)}
          </div>
          <div className="mt-2 text-xs text-[#7D8696] tabular-nums">
            會員總餘額 NT$ {formatNumber(metrics.totalPlayerTwd)}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 forge-surface p-5">
          <div className="flex items-center justify-between text-xs text-[#8D96A5]">
            <span>上架虛寶與會員</span>
            <Users className="h-4 w-4 text-[#9AA2B1]" />
          </div>
          <div className="mt-3 font-mono text-2xl font-semibold text-[#F4EFE4] tabular-nums">
            {metrics.listedItemsCount}
            <span className="mx-1.5 text-[#5D6675] font-normal">/</span>
            {players.length}
          </div>
          <div className="mt-2 text-xs text-[#7D8696] tabular-nums">
            總商品數 {items.length} 項 · {players.length} 位玩家
          </div>
        </div>
      </section>

      {/* Popular items ranking + Currency & status distribution */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 rounded-lg border border-white/10 forge-surface p-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/8">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F4EFE4]">熱門商品排行</h2>
              <p className="mt-0.5 text-xs text-[#8A92A0]">
                依有效訂單（不含已取消）累計售出數量排序
              </p>
            </div>
            <Package className="h-4 w-4 text-[#C89B54]" />
          </div>

          {metrics.ranking.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#7D8696]">尚無有效交易紀錄可統計。</p>
          ) : (
            <div className="mt-4 divide-y divide-white/6">
              {metrics.ranking.slice(0, 6).map((row, idx) => {
                const widthPct = Math.max(8, Math.round((row.unitsSold / metrics.maxUnits) * 100));
                return (
                  <div key={row.itemId} className="py-3.5 space-y-2">
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono text-xs text-[#C89B54] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-medium text-[#F0ECE2] truncate">{row.itemName}</span>
                        <span className="text-xs text-[#7D8696] whitespace-nowrap shrink-0">
                          {row.category}
                        </span>
                      </div>
                      <div className="font-mono text-sm font-semibold text-[#E6E3DB] tabular-nums whitespace-nowrap shrink-0">
                        售出 {row.unitsSold}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="h-1.5 flex-1 rounded-full bg-[#1C212A] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#8C6E3B] to-[#E0B872]"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                      <div className="text-[11px] font-mono text-[#8D96A5] tabular-nums whitespace-nowrap shrink-0">
                        {row.diamondAmount > 0 && (
                          <span className="text-[#93C5FD]">{formatNumber(row.diamondAmount)} 鑽</span>
                        )}
                        {row.diamondAmount > 0 && row.twdAmount > 0 && <span className="mx-1.5">·</span>}
                        {row.twdAmount > 0 && (
                          <span className="text-[#E9C98A]">NT$ {formatNumber(row.twdAmount)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="xl:col-span-5 space-y-6">
          {/* Currency & status breakdown */}
          <div className="rounded-lg border border-white/10 forge-surface p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-[#F4EFE4]">付款幣別與訂單狀態</h2>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#9AA2B1]">
                <span>藍鑽付款筆數占比</span>
                <span className="font-mono text-[#93C5FD] tabular-nums">{metrics.diamondRatio}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#1B2029] overflow-hidden">
                <div
                  className="h-full bg-[#3B82F6] transition-all duration-300"
                  style={{ width: `${metrics.diamondRatio}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-[#9AA2B1] pt-1">
                <span>新台幣付款筆數占比</span>
                <span className="font-mono text-[#E9C98A] tabular-nums">{metrics.twdRatio}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#1B2029] overflow-hidden">
                <div
                  className="h-full bg-[#C89B54] transition-all duration-300"
                  style={{ width: `${metrics.twdRatio}%` }}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-white/8 grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="font-mono text-lg font-semibold text-emerald-400 tabular-nums">
                  {metrics.completedCount}
                </div>
                <div className="text-xs text-[#8A92A0]">已完成</div>
                <div className="mt-1 font-mono text-[11px] text-[#6E7786] tabular-nums">
                  {Math.round((metrics.completedCount / totalOrderDenom) * 100)}%
                </div>
              </div>
              <div>
                <div className="font-mono text-lg font-semibold text-[#E5C07B] tabular-nums">
                  {metrics.pendingCount}
                </div>
                <div className="text-xs text-[#8A92A0]">處理中</div>
                <div className="mt-1 font-mono text-[11px] text-[#6E7786] tabular-nums">
                  {Math.round((metrics.pendingCount / totalOrderDenom) * 100)}%
                </div>
              </div>
              <div>
                <div className="font-mono text-lg font-semibold text-red-400 tabular-nums">
                  {metrics.cancelledCount}
                </div>
                <div className="text-xs text-[#8A92A0]">已取消</div>
                <div className="mt-1 font-mono text-[11px] text-[#6E7786] tabular-nums">
                  {Math.round((metrics.cancelledCount / totalOrderDenom) * 100)}%
                </div>
              </div>
            </div>
          </div>

          {/* Recent orders */}
          <div className="rounded-lg border border-white/10 forge-surface p-6">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/8">
              <h3 className="font-display text-base font-semibold text-[#F4EFE4]">最新成交動態</h3>
              <button
                type="button"
                onClick={onNavigateOrders}
                className="text-xs text-[#D8AF68] hover:text-[#E9C98A] transition-colors whitespace-nowrap"
              >
                查看全部訂單
              </button>
            </div>
            <ul className="mt-3 divide-y divide-white/6">
              {recentOrders.map((order) => (
                <li key={order.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm text-[#E6E3DB] truncate">
                      {order.buyerName} · {order.itemName}
                    </div>
                    <div className="text-[11px] font-mono text-[#7D8696] tabular-nums">
                      {formatDateTime(order.createdAt)} · {order.status}
                    </div>
                  </div>
                  <div
                    className={`font-mono text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                      order.currency === 'diamond' ? 'text-[#93C5FD]' : 'text-[#E9C98A]'
                    }`}
                  >
                    {formatPrice(order.totalAmount, order.currency)}
                  </div>
                </li>
              ))}
              {recentOrders.length === 0 && (
                <li className="py-6 text-center text-xs text-[#7D8696]">尚無訂單紀錄</li>
              )}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
