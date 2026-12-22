import { useState, type FormEvent } from 'react';
import { Pencil, Trash2, UserCheck, UserPlus, X } from 'lucide-react';
import { formatDateTime, formatNumber } from '../lib/storage';
import type { Order, Player } from '../types/market';
import { ConfirmModal } from './ConfirmModal';

interface AdminUsersProps {
  players: Player[];
  currentPlayerId: string;
  orders: Order[];
  onCreatePlayer: (payload: {
    name: string;
    roleTitle: string;
    diamondBalance: number;
    twdBalance: number;
  }) => void;
  onUpdatePlayerBalances: (playerId: string, diamondBalance: number, twdBalance: number) => void;
  onSwitchCurrentPlayer: (playerId: string) => void;
  onDeletePlayer: (playerId: string) => void;
}

export function AdminUsers({
  players,
  currentPlayerId,
  orders,
  onCreatePlayer,
  onUpdatePlayerBalances,
  onSwitchCurrentPlayer,
  onDeletePlayer,
}: AdminUsersProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [deletingPlayer, setDeletingPlayer] = useState<Player | null>(null);

  // Create form state
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('騎士 · Lv.70');
  const [newDiamond, setNewDiamond] = useState('10000');
  const [newTwd, setNewTwd] = useState('5000');
  const [formError, setFormError] = useState('');

  // Edit balance form state
  const [editDiamond, setEditDiamond] = useState('0');
  const [editTwd, setEditTwd] = useState('0');
  const [editError, setEditError] = useState('');

  function openEdit(player: Player) {
    setEditingPlayer(player);
    setEditDiamond(String(player.diamondBalance));
    setEditTwd(String(player.twdBalance));
    setEditError('');
  }

  function handleCreateSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      setFormError('請輸入玩家名稱。');
      return;
    }
    const diamond = Math.max(0, parseInt(newDiamond, 10) || 0);
    const twd = Math.max(0, parseInt(newTwd, 10) || 0);
    onCreatePlayer({
      name: trimmed,
      roleTitle: newRole.trim() || '冒險者 · Lv.55',
      diamondBalance: diamond,
      twdBalance: twd,
    });
    setNewName('');
    setNewRole('騎士 · Lv.70');
    setNewDiamond('10000');
    setNewTwd('5000');
    setFormError('');
    setShowCreateModal(false);
  }

  function handleEditSubmit(e: FormEvent) {
    e.preventDefault();
    if (!editingPlayer) return;
    const d = parseInt(editDiamond, 10);
    const t = parseInt(editTwd, 10);
    if (Number.isNaN(d) || d < 0 || Number.isNaN(t) || t < 0) {
      setEditError('餘額必須為大於或等於 0 的整數。');
      return;
    }
    onUpdatePlayerBalances(editingPlayer.id, d, t);
    setEditingPlayer(null);
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#F4EFE4]">使用者管理</h2>
          <p className="mt-1 text-sm text-[#8D96A5]">
            檢視註冊玩家帳戶、新增測試帳號、直接調整藍鑽與新台幣餘額，或切換前台目前登入玩家。
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormError('');
            setShowCreateModal(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-md forge-brass-btn px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0"
        >
          <UserPlus className="h-4 w-4" />
          新增測試玩家
        </button>
      </div>

      {/* Players table */}
      <div className="rounded-lg border border-white/10 forge-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/8 bg-[#12151B] text-xs font-medium text-[#8D96A5]">
                <th className="px-5 py-3.5 whitespace-nowrap">會員編號</th>
                <th className="px-5 py-3.5 whitespace-nowrap">玩家名稱</th>
                <th className="px-5 py-3.5 whitespace-nowrap">職業與等級</th>
                <th className="px-5 py-3.5 whitespace-nowrap text-right">藍鑽餘額</th>
                <th className="px-5 py-3.5 whitespace-nowrap text-right">新台幣餘額</th>
                <th className="px-5 py-3.5 whitespace-nowrap text-right">訂單數</th>
                <th className="px-5 py-3.5 whitespace-nowrap text-right">建立時間</th>
                <th className="px-5 py-3.5 whitespace-nowrap text-right">管理操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6 text-sm">
              {players.map((player) => {
                const isActive = player.id === currentPlayerId;
                const orderCount = orders.filter((o) => o.buyerId === player.id).length;
                return (
                  <tr key={player.id} className="transition-colors hover:bg-white/[0.025]">
                    <td className="px-5 py-3.5 font-mono text-xs text-[#9AA2B1] tabular-nums whitespace-nowrap">
                      {player.accountCode}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <span className="font-medium text-[#F4EFE4]">{player.name}</span>
                      {isActive && (
                        <span className="ml-2 text-xs text-[#D8AF68]">目前登入</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-[#A7AFBD] whitespace-nowrap">
                      {player.roleTitle}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-semibold text-[#93C5FD] tabular-nums whitespace-nowrap">
                      {formatNumber(player.diamondBalance)}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-semibold text-[#E9C98A] tabular-nums whitespace-nowrap">
                      NT$ {formatNumber(player.twdBalance)}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-[#CBD5E1] tabular-nums whitespace-nowrap">
                      {orderCount}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs text-[#7D8696] tabular-nums whitespace-nowrap">
                      {formatDateTime(player.createdAt)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        {!isActive && (
                          <button
                            type="button"
                            onClick={() => onSwitchCurrentPlayer(player.id)}
                            title="切換為前台登入玩家"
                            className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#171C24] px-2.5 py-1.5 text-xs text-[#C7CFD9] transition-colors hover:border-[#C89B54]/40 hover:text-[#E9C98A]"
                          >
                            <UserCheck className="h-3.5 w-3.5" />
                            切換登入
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openEdit(player)}
                          className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#171C24] px-2.5 py-1.5 text-xs text-[#E6E3DB] transition-colors hover:border-[#C89B54]/50 hover:text-[#E9C98A]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          修改餘額
                        </button>
                        <button
                          type="button"
                          disabled={players.length <= 1}
                          onClick={() => setDeletingPlayer(player)}
                          aria-label={`刪除玩家 ${player.name}`}
                          className="inline-flex items-center justify-center rounded-md border border-white/10 bg-[#171C24] p-1.5 text-[#9AA2B1] transition-colors hover:border-red-500/40 hover:text-red-400 disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create player modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowCreateModal(false)}
        >
          <form
            onSubmit={handleCreateSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-lg border border-[#C89B54]/25 forge-surface p-6 space-y-4 shadow-2xl animate-fade-in"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#F4EFE4]">新增測試玩家</h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded p-1 text-[#8A92A0] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs text-[#9AA2B1] mb-1.5">玩家名稱</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="例如：說話之島遊俠"
                className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#C89B54] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-[#9AA2B1] mb-1.5">職業與等級</label>
              <input
                type="text"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                placeholder="例如：妖精 · Lv.72"
                className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#C89B54] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#9AA2B1] mb-1.5">初始藍鑽</label>
                <input
                  type="number"
                  min={0}
                  value={newDiamond}
                  onChange={(e) => setNewDiamond(e.target.value)}
                  className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 font-mono text-sm text-[#93C5FD] tabular-nums focus:border-[#5B9CF6] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-[#9AA2B1] mb-1.5">初始新台幣</label>
                <input
                  type="number"
                  min={0}
                  value={newTwd}
                  onChange={(e) => setNewTwd(e.target.value)}
                  className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 font-mono text-sm text-[#E9C98A] tabular-nums focus:border-[#C89B54] focus:outline-none"
                />
              </div>
            </div>

            {formError && <p className="text-xs text-red-400">{formError}</p>}

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-md border border-white/10 bg-[#1B2029] px-4 py-2 text-sm text-[#CBD5E1] hover:bg-[#252C38]"
              >
                取消
              </button>
              <button type="submit" className="rounded-md forge-brass-btn px-4 py-2 text-sm font-semibold">
                建立玩家
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit player balance modal */}
      {editingPlayer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setEditingPlayer(null)}
        >
          <form
            onSubmit={handleEditSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-lg border border-[#C89B54]/25 forge-surface p-6 space-y-4 shadow-2xl animate-fade-in"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F4EFE4]">修改玩家餘額</h3>
                <p className="text-xs text-[#8A92A0]">
                  {editingPlayer.name} · {editingPlayer.accountCode}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingPlayer(null)}
                className="rounded p-1 text-[#8A92A0] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs text-[#9AA2B1] mb-1.5">藍鑽餘額</label>
              <input
                type="number"
                min={0}
                value={editDiamond}
                onChange={(e) => setEditDiamond(e.target.value)}
                className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 font-mono text-base text-[#93C5FD] tabular-nums focus:border-[#5B9CF6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-[#9AA2B1] mb-1.5">新台幣餘額（NT$）</label>
              <input
                type="number"
                min={0}
                value={editTwd}
                onChange={(e) => setEditTwd(e.target.value)}
                className="w-full rounded-md border border-white/12 bg-[#101318] px-3 py-2 font-mono text-base text-[#E9C98A] tabular-nums focus:border-[#C89B54] focus:outline-none"
              />
            </div>

            {editError && <p className="text-xs text-red-400">{editError}</p>}

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingPlayer(null)}
                className="rounded-md border border-white/10 bg-[#1B2029] px-4 py-2 text-sm text-[#CBD5E1] hover:bg-[#252C38]"
              >
                取消
              </button>
              <button type="submit" className="rounded-md forge-brass-btn px-4 py-2 text-sm font-semibold">
                儲存變更
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={!!deletingPlayer}
        title="刪除測試玩家"
        description={`確定要刪除玩家「${deletingPlayer?.name ?? ''}」嗎？此動作無法復原，但既有訂單紀錄仍會保留供帳務稽核。`}
        confirmLabel="確認刪除"
        destructive
        onCancel={() => setDeletingPlayer(null)}
        onConfirm={() => {
          if (deletingPlayer) {
            onDeletePlayer(deletingPlayer.id);
            setDeletingPlayer(null);
          }
        }}
      />
    </div>
  );
}
