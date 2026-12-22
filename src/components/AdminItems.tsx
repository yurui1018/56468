import { useMemo, useState, type FormEvent } from 'react';
import { Eye, EyeOff, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { formatNumber } from '../lib/storage';
import {
  ITEM_CATEGORIES,
  type ItemCategory,
  type ItemIconKey,
  type MarketItem,
} from '../types/market';
import { ConfirmModal } from './ConfirmModal';
import { ItemArtwork } from './ItemArtwork';

interface AdminItemsProps {
  items: MarketItem[];
  onCreateItem: (item: Omit<MarketItem, 'id' | 'code' | 'createdAt'>) => void;
  onUpdateItem: (item: MarketItem) => void;
  onToggleItemListed: (itemId: string) => void;
  onDeleteItem: (itemId: string) => void;
}

const ICON_OPTIONS: { key: ItemIconKey; label: string }[] = [
  { key: 'custom_blade', label: '魔法長劍' },
  { key: 'custom_shield', label: '鋼鐵盾牌' },
  { key: 'custom_gem', label: '光輝結晶' },
  { key: 'custom_scroll', label: '附魔卷軸' },
  { key: 'custom_potion', label: '煉金藥水' },
  { key: 'blue_diamond', label: '藍鑽原石' },
  { key: 'adena_coin', label: '王國金幣' },
  { key: 'strength_ring', label: '寶石戒指' },
];

function defaultIconForCategory(cat: ItemCategory): ItemIconKey {
  switch (cat) {
    case '武器':
      return 'custom_blade';
    case '防具':
      return 'custom_shield';
    case '卷軸':
      return 'custom_scroll';
    case '消耗品':
      return 'custom_potion';
    case '貨幣':
    default:
      return 'custom_gem';
  }
}

export function AdminItems({
  items,
  onCreateItem,
  onUpdateItem,
  onToggleItemListed,
  onDeleteItem,
}: AdminItemsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'全部' | ItemCategory>('全部');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MarketItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<MarketItem | null>(null);

  // Form fields
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ItemCategory>('武器');
  const [description, setDescription] = useState('');
  const [stats, setStats] = useState('');
  const [classLimit, setClassLimit] = useState('全職業通用');
  const [rarityLabel, setRarityLabel] = useState('經典道具');
  const [diamondPrice, setDiamondPrice] = useState('1000');
  const [twdPrice, setTwdPrice] = useState('600');
  const [iconKey, setIconKey] = useState<ItemIconKey>('custom_blade');
  const [isListed, setIsListed] = useState(true);
  const [formError, setFormError] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryFilter !== '全部' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [items, searchQuery, categoryFilter]);

  function openCreateModal() {
    setEditingItem(null);
    setName('');
    setCategory('武器');
    setDescription('');
    setStats('');
    setClassLimit('全職業通用');
    setRarityLabel('經典道具');
    setDiamondPrice('1000');
    setTwdPrice('600');
    setIconKey('custom_blade');
    setIsListed(true);
    setFormError('');
    setModalOpen(true);
  }

  function openEditModal(item: MarketItem) {
    setEditingItem(item);
    setName(item.name);
    setCategory(item.category);
    setDescription(item.description);
    setStats(item.stats);
    setClassLimit(item.classLimit);
    setRarityLabel(item.rarityLabel ?? '');
    setDiamondPrice(String(item.diamondPrice));
    setTwdPrice(String(item.twdPrice));
    setIconKey(item.iconKey);
    setIsListed(item.isListed);
    setFormError('');
    setModalOpen(true);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedDesc = description.trim();
    const dPrice = parseInt(diamondPrice, 10);
    const tPrice = parseInt(twdPrice, 10);

    if (!trimmedName) {
      setFormError('請輸入虛寶名稱。');
      return;
    }
    if (!trimmedDesc) {
      setFormError('請輸入道具詳細介紹。');
      return;
    }
    if (Number.isNaN(dPrice) || dPrice <= 0 || Number.isNaN(tPrice) || tPrice <= 0) {
      setFormError('藍鑽價格與新台幣價格皆須為正整數。');
      return;
    }

    if (editingItem) {
      onUpdateItem({
        ...editingItem,
        name: trimmedName,
        category,
        description: trimmedDesc,
        stats: stats.trim() || '經典亞丁大陸道具',
        classLimit: classLimit.trim() || '全職業通用',
        rarityLabel: rarityLabel.trim() || undefined,
        diamondPrice: dPrice,
        twdPrice: tPrice,
        iconKey: editingItem.imageUrl ? editingItem.iconKey : iconKey,
        isListed,
      });
    } else {
      onCreateItem({
        name: trimmedName,
        category,
        description: trimmedDesc,
        stats: stats.trim() || '經典亞丁大陸道具',
        classLimit: classLimit.trim() || '全職業通用',
        rarityLabel: rarityLabel.trim() || undefined,
        diamondPrice: dPrice,
        twdPrice: tPrice,
        iconKey,
        isListed,
      });
    }
    setModalOpen(false);
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#F4EFE4]">虛寶管理</h2>
          <p className="mt-1 text-sm text-[#8D96A5]">
            新增自訂《天堂》商品、調整藍鑽與新台幣價格，或一鍵切換上架與下架狀態（同步反映於前台市集）。
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-md forge-brass-btn px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" />
          新增虛寶
        </button>
      </div>

      {/* Category & search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-1 overflow-x-auto">
          {(['全部', ...ITEM_CATEGORIES] as const).map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-2 text-sm rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#231E15] text-[#E6C27D] border border-[#C89B54]/40 font-medium'
                    : 'text-[#9AA2B1] border border-transparent hover:text-[#E6E3DB] hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7C8594]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋商品名稱或編號..."
            className="w-full rounded-md border border-white/10 bg-[#12161C] pl-9 pr-3 py-2 text-sm text-[#E6E3DB] placeholder-[#6E7786] focus:border-[#C89B54]/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Item management table */}
      <div className="rounded-lg border border-white/10 forge-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/8 bg-[#12151B] text-xs font-medium text-[#8D96A5]">
                <th className="px-5 py-3.5 whitespace-nowrap">道具</th>
                <th className="px-5 py-3.5 whitespace-nowrap">分類</th>
                <th className="px-5 py-3.5 whitespace-nowrap text-right">藍鑽價格</th>
                <th className="px-5 py-3.5 whitespace-nowrap text-right">新台幣價格</th>
                <th className="px-5 py-3.5 whitespace-nowrap">上架狀態</th>
                <th className="px-5 py-3.5 whitespace-nowrap text-right">管理操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6 text-sm">
              {filteredItems.map((item) => (
                <tr key={item.id} className="transition-colors hover:bg-white/[0.025]">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3 min-w-[220px]">
                      <ItemArtwork
                        iconKey={item.iconKey}
                        imageUrl={item.imageUrl}
                        alt={item.name}
                        className="h-11 w-11 rounded border border-white/10 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-medium text-[#F4EFE4] truncate">{item.name}</div>
                        <div className="font-mono text-xs text-[#7D8696] tabular-nums">
                          {item.code}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-[#A7AFBD] whitespace-nowrap">{item.category}</td>
                  <td className="px-5 py-3 text-right font-mono font-semibold text-[#93C5FD] tabular-nums whitespace-nowrap">
                    {formatNumber(item.diamondPrice)}
                  </td>
                  <td className="px-5 py-3 text-right font-mono font-semibold text-[#E9C98A] tabular-nums whitespace-nowrap">
                    NT$ {formatNumber(item.twdPrice)}
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onToggleItemListed(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                        item.isListed
                          ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                          : 'border-white/15 bg-white/5 text-[#9AA2B1] hover:text-white'
                      }`}
                    >
                      {item.isListed ? (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          上架中
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          已下架
                        </>
                      )}
                    </button>
                  </td>
                  <td className="px-5 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#171C24] px-2.5 py-1.5 text-xs text-[#E6E3DB] transition-colors hover:border-[#C89B54]/50 hover:text-[#E9C98A]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        編輯
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingItem(item)}
                        aria-label={`刪除商品 ${item.name}`}
                        className="inline-flex items-center justify-center rounded-md border border-white/10 bg-[#171C24] p-1.5 text-[#9AA2B1] transition-colors hover:border-red-500/40 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-[#7D8696]">
                    查無符合條件的虛寶。
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Item modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-lg border border-[#C89B54]/25 forge-surface p-6 space-y-4 shadow-2xl animate-fade-in"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#F4EFE4]">
                {editingItem ? `編輯虛寶 — ${editingItem.name}` : '新增《天堂》虛寶'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded p-1 text-[#8A92A0] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#9AA2B1] mb-1.5">商品名稱</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="例如：真・冥皇執行劍"
                  className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#C89B54] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-[#9AA2B1] mb-1.5">商品分類</label>
                <select
                  value={category}
                  onChange={(e) => {
                    const nextCat = e.target.value as ItemCategory;
                    setCategory(nextCat);
                    if (!editingItem) setIconKey(defaultIconForCategory(nextCat));
                  }}
                  className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#C89B54] focus:outline-none"
                >
                  {ITEM_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#12161C]">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#9AA2B1] mb-1.5">詳細道具介紹</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="輸入道具背景故事、強化特性或交易說明..."
                className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#C89B54] focus:outline-none resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#9AA2B1] mb-1.5">屬性數值摘要</label>
                <input
                  type="text"
                  value={stats}
                  onChange={(e) => setStats(e.target.value)}
                  placeholder="例如：攻擊 28/32 · 額外攻擊 +5"
                  className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#C89B54] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-[#9AA2B1] mb-1.5">職業限制</label>
                <input
                  type="text"
                  value={classLimit}
                  onChange={(e) => setClassLimit(e.target.value)}
                  placeholder="全職業通用"
                  className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#C89B54] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#9AA2B1] mb-1.5">藍鑽價格</label>
                <input
                  type="number"
                  min={1}
                  value={diamondPrice}
                  onChange={(e) => setDiamondPrice(e.target.value)}
                  className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 font-mono text-sm text-[#93C5FD] tabular-nums focus:border-[#5B9CF6] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-[#9AA2B1] mb-1.5">新台幣價格（NT$）</label>
                <input
                  type="number"
                  min={1}
                  value={twdPrice}
                  onChange={(e) => setTwdPrice(e.target.value)}
                  className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 font-mono text-sm text-[#E9C98A] tabular-nums focus:border-[#C89B54] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#9AA2B1] mb-1.5">稀有度標籤（選填）</label>
                <input
                  type="text"
                  value={rarityLabel}
                  onChange={(e) => setRarityLabel(e.target.value)}
                  placeholder="例如：傳說神兵"
                  className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#C89B54] focus:outline-none"
                />
              </div>

              {!editingItem?.imageUrl && (
                <div>
                  <label className="block text-xs text-[#9AA2B1] mb-1.5">圖示樣式</label>
                  <select
                    value={iconKey}
                    onChange={(e) => setIconKey(e.target.value as ItemIconKey)}
                    className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#C89B54] focus:outline-none"
                  >
                    {ICON_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key} className="bg-[#12161C]">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <label className="inline-flex items-center gap-2.5 text-sm text-[#D6D2C9] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={isListed}
                onChange={(e) => setIsListed(e.target.checked)}
                className="h-4 w-4 rounded border-white/20 bg-[#101318] accent-[#C89B54]"
              />
              立即於前台虛寶市集上架販售
            </label>

            {formError && <p className="text-xs text-red-400">{formError}</p>}

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-md border border-white/10 bg-[#1B2029] px-4 py-2 text-sm text-[#CBD5E1] hover:bg-[#252C38]"
              >
                取消
              </button>
              <button type="submit" className="rounded-md forge-brass-btn px-5 py-2 text-sm font-semibold">
                {editingItem ? '儲存修改' : '確認新增'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={!!deletingItem}
        title="刪除虛寶商品"
        description={`確定要刪除「${deletingItem?.name ?? ''}」嗎？刪除後前台市集將不再顯示此項商品，歷史訂單仍會保留。`}
        confirmLabel="確認刪除"
        destructive
        onCancel={() => setDeletingItem(null)}
        onConfirm={() => {
          if (deletingItem) {
            onDeleteItem(deletingItem.id);
            setDeletingItem(null);
          }
        }}
      />
    </div>
  );
}
