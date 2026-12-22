import { useState, type FormEvent } from 'react';
import { CheckCircle2, Diamond, PlusCircle, Wallet } from 'lucide-react';
import { formatDateTime, formatNumber, formatPrice } from '../lib/storage';
import type { CurrencyType, Player, TopUpRecord } from '../types/market';

interface TopUpViewProps {
  player: Player;
  topUps: TopUpRecord[];
  initialCurrency?: CurrencyType;
  onTopUp: (currency: CurrencyType, amount: number) => void;
}

const DIAMOND_PRESETS = [1000, 3000, 5000, 10000, 30000];
const TWD_PRESETS = [500, 1000, 3000, 5000, 10000];

export function TopUpView({
  player,
  topUps,
  initialCurrency = 'diamond',
  onTopUp,
}: TopUpViewProps) {
  const [currency, setCurrency] = useState<CurrencyType>(initialCurrency);
  const [amountInput, setAmountInput] = useState<string>(
    initialCurrency === 'diamond' ? '3000' : '1000'
  );
  const [error, setError] = useState('');

  const parsedAmount = parseInt(amountInput, 10);
  const isValidAmount = !Number.isNaN(parsedAmount) && parsedAmount > 0 && parsedAmount <= 10000000;
  const presets = currency === 'diamond' ? DIAMOND_PRESETS : TWD_PRESETS;
  const currentBalance = currency === 'diamond' ? player.diamondBalance : player.twdBalance;
  const previewBalance = isValidAmount ? currentBalance + parsedAmount : currentBalance;

  const playerTopUps = topUps.filter((t) => t.playerId === player.id);

  function handleCurrencySwitch(next: CurrencyType) {
    setCurrency(next);
    setAmountInput(next === 'diamond' ? '3000' : '1000');
    setError('');
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValidAmount) {
      setError('請輸入 1 到 10,000,000 之間的正整數金額。');
      return;
    }
    setError('');
    onTopUp(currency, parsedAmount);
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Current player balances summary */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-lg border border-[#5B9CF6]/25 forge-surface p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#9AA2B1]">目前藍鑽餘額</span>
            <Diamond className="h-5 w-5 text-[#5B9CF6]" />
          </div>
          <div className="mt-3 font-mono text-3xl font-semibold text-[#93C5FD] tabular-nums">
            {formatNumber(player.diamondBalance)}
            <span className="ml-2 font-sans text-sm font-normal text-[#8A97AB]">藍鑽</span>
          </div>
          <p className="mt-2 text-xs text-[#7D8696]">
            帳戶：{player.name} · {player.accountCode}
          </p>
        </div>

        <div className="rounded-lg border border-[#C89B54]/25 forge-surface p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#9AA2B1]">目前新台幣餘額</span>
            <Wallet className="h-5 w-5 text-[#E0B872]" />
          </div>
          <div className="mt-3 font-mono text-3xl font-semibold text-[#E9C98A] tabular-nums">
            NT$ {formatNumber(player.twdBalance)}
          </div>
          <p className="mt-2 text-xs text-[#7D8696]">
            模擬儲值不串接真實金流，儲值後立即寫入瀏覽器 localStorage
          </p>
        </div>
      </section>

      {/* Main simulated top-up form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-lg border border-white/10 forge-surface p-6 space-y-6"
        >
          <div>
            <h2 className="font-display text-xl font-semibold text-[#F4EFE4]">雙幣別模擬儲值</h2>
            <p className="mt-1 text-sm text-[#9AA2B1]">
              選擇欲補充的幣別與金額，確認後將立即入帳至目前登入的「{player.name}」帳戶。
            </p>
          </div>

          {/* Currency tabs */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleCurrencySwitch('diamond')}
              className={`flex items-center justify-center gap-2 rounded-md border py-3 px-4 text-sm font-medium transition-colors ${
                currency === 'diamond'
                  ? 'border-[#5B9CF6] bg-[#162338] text-[#DBEAFE]'
                  : 'border-white/10 bg-[#12161C] text-[#9AA2B1] hover:text-[#E6E3DB]'
              }`}
            >
              <Diamond className="h-4 w-4 text-[#5B9CF6]" />
              儲值藍鑽
            </button>

            <button
              type="button"
              onClick={() => handleCurrencySwitch('twd')}
              className={`flex items-center justify-center gap-2 rounded-md border py-3 px-4 text-sm font-medium transition-colors ${
                currency === 'twd'
                  ? 'border-[#C89B54] bg-[#241E14] text-[#F4E3BF]'
                  : 'border-white/10 bg-[#12161C] text-[#9AA2B1] hover:text-[#E6E3DB]'
              }`}
            >
              <Wallet className="h-4 w-4 text-[#E0B872]" />
              儲值新台幣
            </button>
          </div>

          {/* Custom amount input */}
          <div>
            <label htmlFor="topup-amount" className="block text-sm font-medium text-[#D6D2C9] mb-2">
              儲值金額（{currency === 'diamond' ? '藍鑽' : '新台幣 NT$'}）
            </label>
            <input
              id="topup-amount"
              type="number"
              min={1}
              max={10000000}
              step={1}
              value={amountInput}
              onChange={(e) => {
                setAmountInput(e.target.value);
                if (error) setError('');
              }}
              placeholder="輸入欲儲值的正整數金額"
              className="w-full rounded-md border border-white/12 bg-[#101318] px-4 py-3 font-mono text-lg text-[#F4EFE4] tabular-nums focus:border-[#C89B54] focus:outline-none"
            />
            {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
          </div>

          {/* Quick preset buttons */}
          <div>
            <span className="block text-xs text-[#8A92A0] mb-2">快捷面額</span>
            <div className="flex flex-wrap gap-2">
              {presets.map((val) => {
                const selected = parsedAmount === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setAmountInput(String(val));
                      setError('');
                    }}
                    className={`rounded-md border px-3.5 py-2 font-mono text-xs tabular-nums transition-colors ${
                      selected
                        ? 'border-[#C89B54] bg-[#241E14] text-[#E9C98A]'
                        : 'border-white/10 bg-[#12161C] text-[#A8B0BE] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    +{formatNumber(val)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preview & submit */}
          <div className="pt-4 border-t border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5 text-sm">
              <div className="text-xs text-[#8A92A0]">儲值後預估餘額</div>
              <div className="font-mono font-semibold text-emerald-400 tabular-nums">
                {formatPrice(previewBalance, currency)}
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md forge-brass-btn px-6 py-2.5 text-sm font-semibold whitespace-nowrap"
            >
              <PlusCircle className="h-4 w-4" />
              立即模擬儲值
            </button>
          </div>
        </form>

        {/* Recent top-up history */}
        <div className="lg:col-span-5 rounded-lg border border-white/10 forge-surface p-6">
          <h3 className="font-display text-lg font-semibold text-[#F4EFE4]">近期儲值紀錄</h3>
          <p className="mt-1 text-xs text-[#8A92A0]">僅顯示「{player.name}」的儲值明細</p>

          {playerTopUps.length === 0 ? (
            <div className="mt-8 pb-4 text-center text-sm text-[#7D8696]">
              尚無模擬儲值紀錄。
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-white/8">
              {playerTopUps.slice(0, 8).map((rec) => (
                <li key={rec.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-sm text-[#E6E3DB]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span>{rec.currency === 'diamond' ? '藍鑽儲值' : '新台幣儲值'}</span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-[#7D8696] tabular-nums">
                      {formatDateTime(rec.createdAt)}
                    </div>
                  </div>
                  <div
                    className={`font-mono text-sm font-semibold tabular-nums whitespace-nowrap ${
                      rec.currency === 'diamond' ? 'text-[#93C5FD]' : 'text-[#E9C98A]'
                    }`}
                  >
                    +{formatPrice(rec.amount, rec.currency)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
