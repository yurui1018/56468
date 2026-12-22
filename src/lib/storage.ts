import { createSeedState, STATE_VERSION } from '../data/seed';
import type { AppState, CurrencyType } from '../types/market';

export const STORAGE_KEY = 'lineage_aden_otc_v1';

export function loadState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createSeedState();
      saveState(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (
      !parsed ||
      parsed.version !== STATE_VERSION ||
      !Array.isArray(parsed.players) ||
      !Array.isArray(parsed.items) ||
      !Array.isArray(parsed.orders) ||
      parsed.players.length === 0
    ) {
      const initial = createSeedState();
      saveState(initial);
      return initial;
    }
    const hasActive = parsed.players.some((p) => p.id === parsed.currentPlayerId);
    return {
      version: STATE_VERSION,
      currentPlayerId: hasActive ? parsed.currentPlayerId! : parsed.players[0].id,
      players: parsed.players,
      items: parsed.items,
      orders: parsed.orders,
      topUps: Array.isArray(parsed.topUps) ? parsed.topUps : [],
    };
  } catch {
    return createSeedState();
  }
}

export function saveState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetState(): AppState {
  const fresh = createSeedState();
  saveState(fresh);
  return fresh;
}

export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString('zh-Hant-TW');
}

export function formatPrice(amount: number, currency: CurrencyType): string {
  if (currency === 'diamond') {
    return `${formatNumber(amount)} 藍鑽`;
  }
  return `NT$ ${formatNumber(amount)}`;
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${y}/${m}/${d} ${hh}:${mm}`;
}

export function generateOrderNumber(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `AD-${y}${m}${d}-${suffix}`;
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}
