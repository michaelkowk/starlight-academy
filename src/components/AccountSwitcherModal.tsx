import React, { useState } from 'react';
import { UserPlus, Check, Trash2, Sparkles } from 'lucide-react';
import type { AccountRecord } from '../store/useGameStore';
import { HeroAvatar } from './HeroAvatar';
import { BlueDiamond, GoldLightning } from './StatIcons';
import { GameModal } from './GameModal';
import { playSfx } from '../lib/audio';

interface AccountSwitcherModalProps {
  open: boolean;
  onClose: () => void;
  accounts: AccountRecord[];
  activeAccountId: string;
  onSwitch: (id: string) => void;
  onCreate: (name: string) => void;
  onDelete: (id: string) => void;
}

export const AccountSwitcherModal: React.FC<AccountSwitcherModalProps> = ({
  open,
  onClose,
  accounts,
  activeAccountId,
  onSwitch,
  onCreate,
  onDelete,
}) => {
  const [newName, setNewName] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim() || '小公主';
    playSfx('complete');
    onCreate(trimmed);
    setNewName('');
    onClose();
  };

  return (
    <GameModal open={open} onClose={onClose} title="👧 账号切换与新建宝贝账号">
      <div className="space-y-4">
        <p className="text-xs sm:text-sm text-[var(--theme-ink-soft)]">
          每个账号都有独立的闯关进度、蓝钻石、衣橱装扮与梦幻相册！爸爸体验完后，点下面切换到宝贝的全新账号就能从第 1 关开始玩啦 ✨
        </p>

        {/* Existing Accounts List */}
        <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
          {accounts.map((acc) => {
            const active = acc.id === activeAccountId;
            const p = acc.progress;
            const cleared = Object.keys(p.completedLessons).length;
            return (
              <div
                key={acc.id}
                className={`rounded-2xl border-2 p-3 flex items-center gap-3 transition ${
                  active
                    ? 'border-[var(--theme-primary)] bg-[#f7f2ee]'
                    : 'border-[var(--theme-border)] bg-[#fbf9f4]'
                }`}
              >
                <HeroAvatar
                  hero={p.hero}
                  mood="happy"
                  accessoryId={p.equippedAccessory}
                  size={52}
                  floating={false}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm sm:text-base text-[var(--theme-ink)] truncate">
                      {p.playerName}
                    </span>
                    {!p.onboarded && (
                      <span className="px-2 py-0.5 rounded-full bg-[#e9f2e8] text-[#4c7d57] text-[10px] font-black shrink-0">
                        全新未开始
                      </span>
                    )}
                    {active && (
                      <span className="px-2 py-0.5 rounded-full bg-[#e8f3fa] text-[#2d74a3] text-[10px] font-black shrink-0">
                        当前使用
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs font-bold text-[var(--theme-ink-soft)]">
                    <span>{p.selectedGrade}年级 · {cleared}关</span>
                    <span className="inline-flex items-center gap-1 text-[#9b7518]">
                      <GoldLightning size={12} /> {p.xp}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#2d74a3]">
                      <BlueDiamond size={12} /> {p.gems}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {!active && (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('star');
                        onSwitch(acc.id);
                        onClose();
                      }}
                      className="duo-btn duo-btn-primary px-3.5 py-2 text-xs"
                    >
                      切换
                    </button>
                  )}
                  {active && (
                    <span className="w-8 h-8 rounded-full bg-[#e9f2e8] text-[#4c7d57] inline-flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                  {accounts.length > 1 && (
                    <button
                      type="button"
                      aria-label={`删除账号 ${p.playerName}`}
                      onClick={() => {
                        playSfx('tap');
                        onDelete(acc.id);
                      }}
                      className="duo-btn duo-btn-soft !min-w-[36px] !min-h-[36px] !p-1.5 text-[#b86775]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Create New Fresh Child Account Form */}
        <form onSubmit={handleCreate} className="rounded-2xl bg-[#f4efe7] border border-[var(--theme-border)] p-3.5 space-y-2.5">
          <div className="text-xs font-extrabold text-[var(--theme-ink)] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[var(--theme-primary-dark)]" />
            <span>新建一个全新空白账号（给女儿重新选主角、从头闯关！）</span>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              maxLength={12}
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="输入宝贝昵称（如：朵朵、糖糖）"
              className="flex-1 rounded-xl border-2 border-[var(--theme-border)] bg-[#fbf9f4] px-3.5 py-2 text-sm font-bold text-[var(--theme-ink)] focus:outline-none focus:border-[var(--theme-primary)]"
            />
            <button type="submit" className="duo-btn duo-btn-diamond px-4 py-2 text-xs sm:text-sm shrink-0">
              <UserPlus className="w-4 h-4" />
              <span>新建并进入</span>
            </button>
          </div>
        </form>
      </div>
    </GameModal>
  );
};
