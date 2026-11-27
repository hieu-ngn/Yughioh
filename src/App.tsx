import React, { useState, useEffect } from 'react'
import { ALL_CARDS, INITIAL_COLLECTION, STARTER_DECK_IDS } from './data/cards'
import { YugiohCard } from './types/game'
import { CardView, RARITY_CONFIG } from './components/CardView'
import { PackOpener } from './components/PackOpener'
import { DeckBuilder } from './components/DeckBuilder'
import { DuelArena } from './components/DuelArena'
import {
  Swords,
  PackageOpen,
  Layers,
  Sparkles,
  Gem,
  Trophy,
  X,
  RotateCcw,
  Star
} from 'lucide-react'

type ActiveTab = 'DUEL' | 'PACKS' | 'DECK'

const STORAGE_KEYS = {
  GEMS: 'ygo_nexus_gems_v1',
  WINS: 'ygo_nexus_wins_v1',
  COLLECTION: 'ygo_nexus_collection_v1',
  DECK: 'ygo_nexus_deck_v1'
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('DUEL')

  const [gems, setGems] = useState<number>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.GEMS)
    return saved ? parseInt(saved, 10) : 600
  })

  const [wins, setWins] = useState<number>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.WINS)
    return saved ? parseInt(saved, 10) : 0
  })

  const [collection, setCollection] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COLLECTION)
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return INITIAL_COLLECTION
      }
    }
    return INITIAL_COLLECTION
  })

  const [deckIds, setDeckIds] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DECK)
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return STARTER_DECK_IDS
      }
    }
    return STARTER_DECK_IDS
  })

  const [inspectedCard, setInspectedCard] = useState<YugiohCard | null>(null)
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GEMS, String(gems))
  }, [gems])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WINS, String(wins))
  }, [wins])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COLLECTION, JSON.stringify(collection))
  }, [collection])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DECK, JSON.stringify(deckIds))
  }, [deckIds])

  const showToast = (msg: string) => {
    setToastMsg(msg)
    setTimeout(() => {
      setToastMsg(prev => (prev === msg ? null : prev))
    }, 2800)
  }

  const handleOpenPack = (cost: number, drawnCards: YugiohCard[]) => {
    setGems(prev => Math.max(0, prev - cost))
    setCollection(prev => {
      const next = { ...prev }
      for (const c of drawnCards) {
        next[c.id] = (next[c.id] || 0) + 1
      }
      return next
    })
  }

  const handleCraftCard = (card: YugiohCard, cost: number) => {
    if (gems < cost) return
    setGems(prev => prev - cost)
    setCollection(prev => ({
      ...prev,
      [card.id]: (prev[card.id] || 0) + 1
    }))
    showToast(`✨ Chế tạo thành công [${card.vietnameseName}]!`)
  }

  const handleWinDuel = (rewardGems: number, opponentName: string) => {
    setGems(prev => prev + rewardGems)
    setWins(prev => prev + 1)
    showToast(`🏆 Đánh bại ${opponentName}! Nhận +${rewardGems} Gems!`)
  }

  const handleResetSave = () => {
    if (!window.confirm('Bạn có chắc muốn đặt lại dữ liệu về mặc định (600 Gems & Bộ bài khởi đầu)?')) return
    setGems(600)
    setWins(0)
    setCollection(INITIAL_COLLECTION)
    setDeckIds(STARTER_DECK_IDS)
    showToast('🔄 Đã khôi phục dữ liệu mặc định!')
  }

  const uniqueOwnedCount = Object.keys(collection).filter(k => (collection[k] || 0) > 0).length

  return (
    <div className="min-h-screen flex flex-col bg-[#070B14] text-slate-100">
      {/* Top Navigation Header */}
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

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveTab('DUEL')}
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
              onClick={() => setActiveTab('PACKS')}
              className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                activeTab === 'PACKS'
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-lg shadow-amber-500/25'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <PackageOpen className="w-4 h-4" />
              <span>Mở Gói Bài (Packs)</span>
            </button>

            <button
              onClick={() => setActiveTab('DECK')}
              className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                activeTab === 'DECK'
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-lg shadow-amber-500/25'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Bộ Bài ({deckIds.length})</span>
            </button>
          </nav>

          {/* Player Stats: Gems, Collection Progress, Wins */}
          <div className="flex items-center gap-2.5">
            <div className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center gap-1.5 text-amber-300 font-black text-xs">
              <Gem className="w-4 h-4 text-amber-400 fill-amber-400/30" />
              <span>{gems.toLocaleString()} Gems</span>
            </div>

            <div className="hidden sm:flex px-3 py-1.5 rounded-xl bg-purple-500/15 border border-purple-500/30 items-center gap-1.5 text-purple-200 font-bold text-xs">
              <Layers className="w-3.5 h-3.5 text-purple-400" />
              <span>Kho: {uniqueOwnedCount}/{ALL_CARDS.length}</span>
            </div>

            <div className="hidden md:flex px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 items-center gap-1.5 text-emerald-300 font-bold text-xs">
              <Trophy className="w-3.5 h-3.5 text-emerald-400" />
              <span>{wins} Thắng</span>
            </div>

            <button
              onClick={handleResetSave}
              title="Đặt lại dữ liệu gốc"
              className="p-2 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-amber-300 transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-slate-900 border-2 border-amber-400 text-amber-200 font-bold text-xs shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {activeTab === 'DUEL' && (
          <DuelArena
            playerDeckIds={deckIds}
            onWinDuel={handleWinDuel}
            onInspectCard={card => setInspectedCard(card)}
          />
        )}

        {activeTab === 'PACKS' && (
          <PackOpener
            gems={gems}
            collection={collection}
            onOpenPack={handleOpenPack}
            onAddFreeGems={() => {
              setGems(prev => prev + 500)
              showToast('💎 Đã nhận +500 Gems Trợ Cấp Pharaoh!')
            }}
            onInspectCard={card => setInspectedCard(card)}
          />
        )}

        {activeTab === 'DECK' && (
          <DeckBuilder
            deckIds={deckIds}
            collection={collection}
            gems={gems}
            onUpdateDeck={newDeck => setDeckIds(newDeck)}
            onCraftCard={handleCraftCard}
            onInspectCard={card => setInspectedCard(card)}
          />
        )}
      </main>

      {/* Card Detail Modal */}
      {inspectedCard && (
        <div
          onClick={() => setInspectedCard(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="max-w-lg w-full rounded-3xl border-2 border-amber-400/80 bg-slate-900 p-6 shadow-2xl space-y-5 relative"
          >
            <button
              onClick={() => setInspectedCard(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white flex items-center justify-center transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <CardView card={inspectedCard} size="md" showDescription={false} />

              <div className="flex-1 space-y-3 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded border font-bold ${RARITY_CONFIG[inspectedCard.rarity].badgeClass}`}>
                    {RARITY_CONFIG[inspectedCard.rarity].label}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-amber-300 font-bold">
                    {inspectedCard.category}
                  </span>
                  {inspectedCard.attribute && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-950 border border-indigo-500/30 text-indigo-300 font-bold">
                      Hệ: {inspectedCard.attribute}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-cinzel text-xl font-black text-white">
                    {inspectedCard.vietnameseName}
                  </h3>
                  <p className="text-xs text-amber-400 font-semibold">{inspectedCard.name}</p>
                </div>

                {inspectedCard.category === 'MONSTER' && (
                  <div className="flex items-center gap-4 text-xs bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="flex items-center gap-1 text-amber-300 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      Cấp (Level): {inspectedCard.level}
                    </span>
                    <span className="text-red-400 font-black">ATK / {inspectedCard.atk}</span>
                    <span className="text-sky-400 font-black">DEF / {inspectedCard.def}</span>
                  </div>
                )}

                <div className="text-xs text-slate-300 bg-slate-950/90 p-3.5 rounded-xl border border-slate-800 leading-relaxed">
                  <div className="text-[10px] font-bold text-amber-400 uppercase mb-1">
                    [{inspectedCard.race}]
                  </div>
                  {inspectedCard.description}
                </div>

                <div className="text-xs text-slate-400 flex items-center justify-between pt-1">
                  <span>Đang sở hữu trong kho: <strong className="text-emerald-400">{collection[inspectedCard.id] || 0} lá</strong></span>
                  <span>Thuộc gói: <strong className="text-amber-300">{inspectedCard.packId}</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
