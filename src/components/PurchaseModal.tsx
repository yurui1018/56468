import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Diamond, Minus, Plus, Wallet, X } from 'lucide-react';
import { formatNumber, formatPrice } from '../lib/storage';
import type { CurrencyType, MarketItem, Player } from '../types/market';
import { ItemArtwork } from './ItemArtwork';

interface PurchaseModalProps {
  item: MarketItem | null;
  player: Player;
  onClose: () => void;
  onConfirmPurchase: (item: MarketItem, quantity: number, currency: CurrencyType) => void;
  onGoToTopUp: (currency: CurrencyType) => void;
}

export function PurchaseModal({
  item,
  player,
  onClose,
  onConfirmPurchase,
  onGoToTopUp,
}: PurchaseModalProps) {
  const [currency, setCurrency] = useState<CurrencyType>('diamond');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (item) {
      setCurrency('diamond');
      setQuantity(1);
    }
  }, [item]);

  if (!item) return null;

  const unitPrice = currency === 'diamond' ? item.diamondPrice : item.twdPrice;
  const totalCost = unitPrice * quantity;
  const currentBalance = currency === 'diamond' ? player.diamondBalance : player.twdBalance;
  const remainingBalance = currentBalance - totalCost;
  const insufficient = remainingBalance < 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/78 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="purchase-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-lg border border-[#C89B54]/25 forge-surface shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left artwork showcase */}
          <div className="md:col-span-5 relative bg-[#0E1116] border-b md:border-b-0 md:border-r border-white/8">
            <ItemArtwork
              iconKey={item.iconKey}
              imageUrl={item.imageUrl}
              alt={item.name}
              className="aspect-square md:aspect-auto md:h-full w-full"
            />
          </div>

          {/* Right contiguous purchase module */}
          <div className="md:col-span-7 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#9AA2B1]">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.code}</span>
                    {item.rarityLabel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#D8AF68]">{item.rarityLabel}</span>
                      </>
                    )}
                  </div>
                  <h2
                    id="purchase-modal-title"
                    className="mt-1.5 font-display text-2xl font-semibold text-[#F4EFE4] tracking-wide"
                  >
                    {item.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="關閉購買視窗"
                  className="rounded-md p-1.5 text-[#8A92A0] transition-colors hover:bg-white/5 hover:text-[#E6E3DB]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#B2BAC7]">{item.description}</p>

              <div className="mt-4 pt-3 border-t border-white/8 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#9AA2B1]">
                <span>{item.stats}</span>
                <span aria-hidden="true">·</span>
                <span>適用：{item.classLimit}</span>
              </div>

              {/* Quantity stepper */}
              <div className="mt-5 flex items-center justify-between gap-4">
                <label className="text-sm font-medium text-[#D6D2C9]">購買數量</label>
                <div className="flex items-center rounded-md border border-white/12 bg-[#12161C]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="減少數量"
                    className="flex h-9 w-9 items-center justify-center text-[#B2BAC7] transition-colors hover:bg-white/5 hover:text-white disabled:opacity-35"
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (Number.isNaN(val)) return;
                      setQuantity(Math.min(99, Math.max(1, val)));
                    }}
                    className="h-9 w-14 bg-transparent text-center font-mono text-sm text-[#F4EFE4] tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    aria-label="增加數量"
                    className="flex h-9 w-9 items-center justify-center text-[#B2BAC7] transition-colors hover:bg-white/5 hover:text-white disabled:opacity-35"
                    disabled={quantity >= 99}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Dual currency selector */}
              <div className="mt-5">
                <span className="block text-sm font-medium text-[#D6D2C9] mb-2.5">選擇付款幣別</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrency('diamond')}
                    className={`rounded-md border p-3 text-left transition-colors ${
                      currency === 'diamond'
                        ? 'border-[#5B9CF6] bg-[#162338] text-[#F4EFE4]'
                        : 'border-white/10 bg-[#12161C] text-[#9AA2B1] hover:border-white/20 hover:text-[#D6D2C9]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs">
                      <Diamond className="h-3.5 w-3.5 text-[#5B9CF6]" />
                      <span>藍鑽付款</span>
                    </div>
                    <div className="mt-1 font-mono text-base font-semibold tabular-nums text-[#93C5FD]">
                      {formatNumber(item.diamondPrice)}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrency('twd')}
                    className={`rounded-md border p-3 text-left transition-colors ${
                      currency === 'twd'
                        ? 'border-[#C89B54] bg-[#241E14] text-[#F4EFE4]'
                        : 'border-white/10 bg-[#12161C] text-[#9AA2B1] hover:border-white/20 hover:text-[#D6D2C9]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs">
                      <Wallet className="h-3.5 w-3.5 text-[#E0B872]" />
                      <span>新台幣付款</span>
                    </div>
                    <div className="mt-1 font-mono text-base font-semibold tabular-nums text-[#E9C98A]">
                      NT$ {formatNumber(item.twdPrice)}
                    </div>
                  </button>
                </div>
              </div>

              {/* Balance summary */}
              <div className="mt-5 pt-4 border-t border-white/8 space-y-1.5 text-sm">
                <div className="flex items-center justify-between text-[#9AA2B1]">
                  <span>應付總額（{quantity} 件）</span>
                  <span className="font-mono font-semibold text-[#F4EFE4] tabular-nums">
                    {formatPrice(totalCost, currency)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#9AA2B1]">
                  <span>目前 {player.name} 餘額</span>
                  <span className="font-mono tabular-nums text-[#CBD5E1]">
                    {formatPrice(currentBalance, currency)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-[#8A92A0]">交易後預估餘額</span>
                  <span
                    className={`font-mono font-medium tabular-nums ${
                      insufficient ? 'text-red-400' : 'text-emerald-400'
                    }`}
                  >
                    {formatPrice(remainingBalance, currency)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              {insufficient ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-red-500/25 bg-red-500/8 p-3">
                  <p className="text-xs text-red-300">
                    {currency === 'diamond' ? '藍鑽' : '新台幣'}餘額不足，尚差{' '}
                    <span className="font-mono font-semibold tabular-nums">
                      {formatPrice(Math.abs(remainingBalance), currency)}
                    </span>
                    。
                  </p>
                  <button
                    type="button"
                    onClick={() => onGoToTopUp(currency)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md forge-brass-btn px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    前往模擬儲值
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-md border border-white/10 bg-[#1B2029] px-4 py-2.5 text-sm font-medium text-[#D1D5DB] transition-colors hover:bg-[#252C38] whitespace-nowrap"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={() => onConfirmPurchase(item, quantity, currency)}
                    className="inline-flex items-center justify-center gap-2 rounded-md forge-brass-btn px-5 py-2.5 text-sm font-semibold transition-all whitespace-nowrap"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    確認購買
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
