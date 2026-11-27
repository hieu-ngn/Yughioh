// ============================================================================
// THANH ĐIỀU HƯỚNG TRÊN CÙNG - HEADER (src/ui/Header.tsx)
// Hiển thị Logo, 3 nút chuyển trang, số Gems, Nút Bật/Tắt Âm Thanh và Nút Reset
// ============================================================================

import React, { useState } from 'react'
import { sfx } from '../utils/sfx'
import {
  Swords,
  PackageOpen,
  Layers,
  Sparkles,
  Gem,
  Trophy,
  RotateCcw,
  Volume2,
  VolumeX
} from 'lucide-react'

export type NavTab = 'DUEL' | 'PACKS' | 'DECK'

interface HeaderProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  gems: number
  wins: number
  uniqueOwnedCount: number
  totalCardCount: number
  deckSize: number
  onResetSave: () => void
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  gems,
  wins,
  uniqueOwnedCount,
  totalCardCount,
  deckSize,
  onResetSave
}) => {
  const [muted, setMuted] = useState(sfx.muted)

  const handleToggleSound = () => {
    const nextMuted = sfx.toggleMute()
    setMuted(nextMuted)
  }

  return (
    <header className="border-b border-amber-500/25 bg-slate-950/90 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/25 border border-yellow-200">
            <Sparkles className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <h1 className="font-cinzel text-lg md:text-xl font-black tracking-wider bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 bg-clip-text text-transparent">
              YU-GI-OH! MILLENNIUM NEXUS
            </h1>
            <p className="text-[11px] text-slate-400">
              Speed Duel Arena • Booster Pack Simulator • Deck Builder
            </p>
          </div>
        </div>

        {/* 3 Nút chuyển màn hình chơi */}
        <nav className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => {
              sfx.playClick()
              onSelectTab('DUEL')
            }}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              activeTab === 'DUEL'
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-lg shadow-amber-500/25'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Swords className="w-4 h-4" />
            <span>Đấu Trường (Duel)</span>
          </button>

          <button
            onClick={() => {
              sfx.playClick()
              onSelectTab('PACKS')
            }}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              activeTab === 'PACKS'
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-lg shadow-amber-500/25'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <PackageOpen className="w-4 h-4" />
            <span>Mở Gói Bài (Shop)</span>
          </button>

          <button
            onClick={() => {
              sfx.playClick()
              onSelectTab('DECK')
            }}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              activeTab === 'DECK'
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-lg shadow-amber-500/25'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Bộ Bài ({deckSize})</span>
          </button>
        </nav>

        {/* Thông tin Gems, Kho Bài, Số Trận Thắng & Âm Thanh */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center gap-1.5 text-amber-300 font-black text-xs">
            <Gem className="w-4 h-4 text-amber-400 fill-amber-400/30" />
            <span>{gems.toLocaleString()} Gems</span>
          </div>

          <div className="hidden sm:flex px-3 py-1.5 rounded-xl bg-purple-500/15 border border-purple-500/30 items-center gap-1.5 text-purple-200 font-bold text-xs">
            <Layers className="w-3.5 h-3.5 text-purple-400" />
            <span>Kho: {uniqueOwnedCount}/{totalCardCount}</span>
          </div>

          <div className="hidden md:flex px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 items-center gap-1.5 text-emerald-300 font-bold text-xs">
            <Trophy className="w-3.5 h-3.5 text-emerald-400" />
            <span>{wins} Thắng</span>
          </div>

          <button
            onClick={handleToggleSound}
            title={muted ? 'Bật hiệu ứng âm thanh' : 'Tắt hiệu ứng âm thanh'}
            className={`p-2 rounded-xl border transition ${
              muted
                ? 'border-slate-800 bg-slate-900 text-slate-500 hover:text-slate-300'
                : 'border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
            }`}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onResetSave}
            title="Đặt lại dữ liệu gốc"
            className="p-2 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-amber-300 transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  )
}
