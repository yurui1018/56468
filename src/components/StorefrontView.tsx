import { useMemo, useState } from 'react';
import { Diamond, Search, ShoppingBag, Wallet, X } from 'lucide-react';
import { formatNumber } from '../lib/storage';
import {
  HERO_BANNER_IMAGE,
  ITEM_CATEGORIES,
  type ItemCategory,
  type MarketItem,
} from '../types/market';
import { ItemArtwork } from './ItemArtwork';

interface StorefrontViewProps {
  items: MarketItem[];
  onSelectItem: (item: MarketItem) => void;
  onNavigateTopUp: () => void;
}

type CategoryFilter = '全部' | ItemCategory;

export function StorefrontView({
  items,
  onSelectItem,
  onNavigateTopUp,
}: StorefrontViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroFailed, setHeroFailed] = useState(false);

  const listedItems = useMemo(() => items.filter((i) => i.isListed), [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return listedItems.filter((item) => {
      const matchCat = selectedCategory === '全部' || item.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.stats.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
      );
    });
  }, [listedItems, selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 全部: listedItems.length };
    for (const cat of ITEM_CATEGORIES) {
      counts[cat] = listedItems.filter((i) => i.category === cat).length;
    }
    return counts;
  }, [listedItems]);

  const categories: CategoryFilter[] = ['全部', ...ITEM_CATEGORIES];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Dark fantasy treasury hero banner */}
      <section className="relative overflow-hidden rounded-lg border border-[#C89B54]/20 bg-[#101318]">
        {!heroFailed && (
          <img
            src={HERO_BANNER_IMAGE}
            alt="亞丁王國皇室寶庫與鐵匠鍛造場"
            referrerPolicy="no-referrer"
            onError={() => setHeroFailed(true)}
            className="h-56 sm:h-64 w-full object-cover object-center"
          />
        )}
        {heroFailed && (
          <div className="h-56 sm:h-64 w-full bg-gradient-to-br from-[#1C1A16] via-[#12151B] to-[#0B0D10]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/94 via-[#0B0D10]/76 to-[#0B0D10]/30"
        />
        <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10 py-6">
          <div className="max-w-xl">
            <p className="text-xs tracking-widest text-[#D8AF68]">
              亞丁商盟 · 雙幣別即時擔保交易
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#F4EFE4] leading-tight [text-wrap:balance]">
              亞丁王國虛寶交易所
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#C2C8D2]">
              精選《天堂》經典武器、防具、強化卷軸與稀有貨幣，支援藍鑽與新台幣雙幣別即時結算，所有交易紀錄皆完整留存於本機帳戶。
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onNavigateTopUp}
                className="inline-flex items-center gap-2 rounded-md forge-brass-btn px-4 py-2 text-sm font-semibold transition-all whitespace-nowrap"
              >
                <Wallet className="h-4 w-4" />
                前往模擬儲值
              </button>
              <span className="text-xs text-[#A3ABB8] tabular-nums">
                目前上架 {listedItems.length} 項經典虛寶
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Category filter & keyword search toolbar */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/8">
        <div
          className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0"
          role="tablist"
          aria-label="道具分類篩選"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-sm rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#231E15] text-[#E6C27D] border border-[#C89B54]/40 font-medium'
                    : 'text-[#9AA2B1] border border-transparent hover:text-[#E6E3DB] hover:bg-white/5'
                }`}
              >
                {cat}
                <span className="ml-1.5 font-mono text-xs opacity-70 tabular-nums">
                  {categoryCounts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7C8594]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋商品名稱、屬性或編號..."
            className="w-full rounded-md border border-white/10 bg-[#12161C] pl-9 pr-9 py-2 text-sm text-[#E6E3DB] placeholder-[#6E7786] transition-colors focus:border-[#C89B54]/60 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="清除搜尋文字"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#7C8594] hover:text-[#E6E3DB]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </section>

      {/* 3-column uniform dark metallic product grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-lg border border-white/8 forge-surface px-6 py-16 text-center">
          <p className="font-display text-lg text-[#D6D2C9]">查無符合條件的虛寶</p>
          <p className="mt-2 text-sm text-[#8A92A0]">
            請嘗試更換分類標籤或清除關鍵字重新搜尋。
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('全部');
              setSearchQuery('');
            }}
            className="mt-5 rounded-md border border-[#C89B54]/40 bg-[#1F1B14] px-4 py-2 text-sm font-medium text-[#E0B872] transition-colors hover:bg-[#2A2318]"
          >
            重設篩選條件
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectItem(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectItem(item);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`查看並購買 ${item.name}`}
              className="group flex flex-col overflow-hidden rounded-lg border border-white/8 forge-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C89B54]/40 cursor-pointer focus-visible:outline-[#C89B54]"
            >
              <ItemArtwork
                iconKey={item.iconKey}
                imageUrl={item.imageUrl}
                alt={item.name}
                className="aspect-[4/3] w-full border-b border-white/6"
              />

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-[#8D96A5]">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{item.code}</span>
                  {item.rarityLabel && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#CFA55B]">{item.rarityLabel}</span>
                    </>
                  )}
                </div>

                <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F2EDE3] tracking-wide group-hover:text-[#E5C07B] transition-colors">
                  {item.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#9AA2B1] line-clamp-2">
                  {item.description}
                </p>

                <div className="mt-3 text-xs text-[#7D8696] truncate">{item.stats}</div>

                {/* Price baseline aligned across all cards */}
                <div className="mt-auto pt-4">
                  <div className="border-t border-white/8 pt-3.5 flex items-end justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 font-mono text-sm font-semibold text-[#7CB5FF] tabular-nums">
                        <Diamond className="h-3.5 w-3.5 text-[#5B9CF6] shrink-0" />
                        <span>{formatNumber(item.diamondPrice)}</span>
                        <span className="font-sans text-xs font-normal text-[#7E8A9C]">藍鑽</span>
                      </div>
                      <div className="font-mono text-sm font-semibold text-[#E5C07B] tabular-nums">
                        NT$ {formatNumber(item.twdPrice)}
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#C89B54]/35 bg-[#1E1A13] px-3 py-1.5 text-xs font-medium text-[#E5C07B] transition-colors group-hover:bg-[#C89B54] group-hover:text-[#12100C] whitespace-nowrap shrink-0">
                      <ShoppingBag className="h-3.5 w-3.5" />
                      購買
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
