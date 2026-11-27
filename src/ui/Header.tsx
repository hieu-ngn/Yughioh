// ============================================================================
// THANH ĐIỀU HƯỚNG PIXEL H5 TƯƠI SÁNG - HEADER (src/ui/Header.tsx)
// Hiển thị Logo Pixel, 3 nút Cốt Truyện / Mở Gói / Bộ Bài, Gems & Âm Thanh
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
  HardDrive,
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
  onOpenSaveModal: () => void
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  gems,
  wins,
  uniqueOwnedCount,
  totalCardCount,
  deckSize,
  onOpenSaveModal
}) => {
  const [muted, setMuted] = useState(sfx.muted)

  const handleToggleSound = () => {
    const nextMuted = sfx.toggleMute()
    setMuted(nextMuted)
  }

  return (
    <header className="border-b-4 border-slate-900 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 sticky top-0 z-40 shadow-[0_4px_0_#0f172a]">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Logo Pixel H5 */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-rose-500 border-[3px] border-slate-900 shadow-[3px_3px_0px_#0f172a] flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-yellow-300" />
          </div>
          <div>
            <h1 className="font-pixel text-xs md:text-sm font-black tracking-tight text-slate-950">
              YU-GI-OH! H5 PIXEL
            </h1>
            <p className="text-xs font-extrabold text-rose-800 mt-0.5">
              Cốt Truyện Anime • Thẻ Bài H5 • Đấu Trường
            </p>
          </div>
        </div>

        {/* 3 Nút chuyển màn hình chơi phong cách Pixel RPG */}
        <nav className="flex items-center gap-2 bg-amber-100 p-1.5 rounded-lg border-[3px] border-slate-900 shadow-[3px_3px_0px_#0f172a]">
          <button
            onClick={() => {
              sfx.playClick()
              onSelectTab('DUEL')
            }}
            className={`px-3.5 py-2 rounded font-black text-xs flex items-center gap-1.5 transition-all ${
              activeTab === 'DUEL'
                ? 'bg-rose-500 text-white border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]'
                : 'text-slate-900 hover:bg-amber-200'
            }`}
          >
            <Swords className="w-4 h-4" />
            <span>Cốt Truyện & Đấu</span>
          </button>

          <button
            onClick={() => {
              sfx.playClick()
              onSelectTab('PACKS')
            }}
            className={`px-3.5 py-2 rounded font-black text-xs flex items-center gap-1.5 transition-all ${
              activeTab === 'PACKS'
                ? 'bg-sky-400 text-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]'
                : 'text-slate-900 hover:bg-amber-200'
            }`}
          >
            <PackageOpen className="w-4 h-4" />
            <span>Gacha Gói Bài</span>
          </button>

          <button
            onClick={() => {
              sfx.playClick()
              onSelectTab('DECK')
            }}
            className={`px-3.5 py-2 rounded font-black text-xs flex items-center gap-1.5 transition-all ${
              activeTab === 'DECK'
                ? 'bg-emerald-400 text-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]'
                : 'text-slate-900 hover:bg-amber-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Bộ Bài ({deckSize})</span>
          </button>
        </nav>

        {/* Thông tin Gems, Kho Bài, Số Trận Thắng & Âm Thanh */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded bg-yellow-300 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] flex items-center gap-1.5 text-slate-950 font-black text-xs">
            <Gem className="w-4 h-4 text-rose-600 fill-rose-400" />
            <span>{gems.toLocaleString()} Gems</span>
          </div>

          <div className="hidden sm:flex px-3 py-1.5 rounded bg-purple-200 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] items-center gap-1.5 text-slate-950 font-black text-xs">
            <Layers className="w-3.5 h-3.5 text-purple-700" />
            <span>Kho: {uniqueOwnedCount}/{totalCardCount}</span>
          </div>

          <div className="hidden md:flex px-3 py-1.5 rounded bg-emerald-200 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] items-center gap-1.5 text-slate-950 font-black text-xs">
            <Trophy className="w-3.5 h-3.5 text-emerald-700" />
            <span>{wins} Thắng</span>
          </div>

          <button
            onClick={handleToggleSound}
            title={muted ? 'Bật hiệu ứng âm thanh' : 'Tắt hiệu ứng âm thanh'}
            className={`p-2 rounded border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] transition ${
              muted
                ? 'bg-slate-200 text-slate-600'
                : 'bg-sky-300 text-slate-950 hover:bg-sky-200'
            }`}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenSaveModal}
            title="Quản lý File Save (.json) & Sao lưu dữ liệu"
            className="px-2.5 py-1.5 rounded border-2 border-slate-900 bg-white hover:bg-yellow-200 text-slate-950 font-black text-xs shadow-[2px_2px_0px_#0f172a] flex items-center gap-1 transition"
          >
            <HardDrive className="w-3.5 h-3.5 text-rose-600" />
            <span className="hidden sm:inline">Save/Load</span>
          </button>
        </div>
      </div>
    </header>
  )
}
