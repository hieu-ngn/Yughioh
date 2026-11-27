// ============================================================================
// MÀN HÌNH QUẢN LÝ BỘ BÀI & CHẾ TẠO BÀI (src/pages/deck/DeckPage.tsx)
// Nơi người chơi tìm kiếm thẻ bài, xếp Deck ra trận và chế tạo (Craft) bài
// ============================================================================

import React, { useState, useMemo } from 'react'
import { ALL_CARDS, CARD_MAP, STARTER_DECK_IDS } from '../../db'
import { GAME_CFG, CRAFT_COST } from '../../cfg/gameCfg'
import { YugiohCard, CardCategory, CardRarity } from '../../types/game'
import { Card, RARITY_CONFIG } from '../../ui/Card'
import {
  Layers,
  Search,
  Plus,
  Minus,
  Trash2,
  Wand2,
  RotateCcw,
  Hammer,
  Gem,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react'

interface DeckPageProps {
  deckIds: string[]
  collection: Record<string, number>
  gems: number
  onUpdateDeck: (newDeckIds: string[]) => void
  onCraftCard: (card: YugiohCard, cost: number) => void
  onInspectCard: (card: YugiohCard) => void
}

export const DeckPage: React.FC<DeckPageProps> = ({
  deckIds,
  collection,
  gems,
  onUpdateDeck,
  onCraftCard,
  onInspectCard
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | CardCategory>('ALL')
  const [rarityFilter, setRarityFilter] = useState<'ALL' | CardRarity>('ALL')
  const [onlyOwned, setOnlyOwned] = useState(false)

  const deckCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const id of deckIds) {
      counts[id] = (counts[id] || 0) + 1
    }
    return counts
  }, [deckIds])

  const deckStats = useMemo(() => {
    let monsters = 0
    let spells = 0
    let traps = 0
    for (const id of deckIds) {
      const c = CARD_MAP[id]
      if (!c) continue
      if (c.category === 'MONSTER') monsters++
      else if (c.category === 'SPELL') spells++
      else traps++
    }
    return { total: deckIds.length, monsters, spells, traps }
  }, [deckIds])

  const addCardToDeck = (cardId: string) => {
    const owned = collection[cardId] || 0
    const inDeck = deckCounts[cardId] || 0
    if (deckIds.length >= GAME_CFG.DECK_MAX_CARDS) return
    if (inDeck >= GAME_CFG.MAX_COPIES_PER_CARD || inDeck >= owned) return
    onUpdateDeck([...deckIds, cardId])
  }

  const removeCardFromDeck = (cardId: string) => {
    const idx = deckIds.indexOf(cardId)
    if (idx === -1) return
    const next = [...deckIds]
    next.splice(idx, 1)
    onUpdateDeck(next)
  }

  const handleAutoBuildDeck = () => {
    const ownedCards: YugiohCard[] = []
    for (const card of ALL_CARDS) {
      const count = Math.min(collection[card.id] || 0, GAME_CFG.MAX_COPIES_PER_CARD)
      for (let i = 0; i < count; i++) {
        ownedCards.push(card)
      }
    }

    const rarityScore: Record<CardRarity, number> = { SCR: 500, UR: 400, SR: 300, R: 200, N: 100 }
    const monsters = ownedCards
      .filter(c => c.category === 'MONSTER')
      .sort((a, b) => (b.atk || 0) + rarityScore[b.rarity] - ((a.atk || 0) + rarityScore[a.rarity]))

    const lowLevelMonsters = monsters.filter(m => (m.level || 4) <= 4).slice(0, 9)
    const highLevelMonsters = monsters.filter(m => (m.level || 4) >= 5).slice(0, 3)

    const spells = ownedCards
      .filter(c => c.category === 'SPELL')
      .sort((a, b) => rarityScore[b.rarity] - rarityScore[a.rarity])
      .slice(0, 5)

    const traps = ownedCards
      .filter(c => c.category === 'TRAP')
      .sort((a, b) => rarityScore[b.rarity] - rarityScore[a.rarity])
      .slice(0, 3)

    const combined = [...highLevelMonsters, ...lowLevelMonsters, ...spells, ...traps]
    if (combined.length >= GAME_CFG.DECK_MIN_CARDS) {
      onUpdateDeck(combined.slice(0, 20).map(c => c.id))
    } else {
      onUpdateDeck(STARTER_DECK_IDS)
    }
  }

  const filteredCatalog = useMemo(() => {
    return ALL_CARDS.filter(card => {
      if (categoryFilter !== 'ALL' && card.category !== categoryFilter) return false
      if (rarityFilter !== 'ALL' && card.rarity !== rarityFilter) return false
      if (onlyOwned && (collection[card.id] || 0) === 0) return false
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase()
        return (
          card.name.toLowerCase().includes(q) ||
          card.vietnameseName.toLowerCase().includes(q) ||
          card.description.toLowerCase().includes(q) ||
          card.race.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [categoryFilter, rarityFilter, onlyOwned, searchQuery, collection])

  const uniqueDeckCards = useMemo(() => {
    const ids = Array.from(new Set(deckIds))
    return ids
      .map(id => CARD_MAP[id])
      .filter(Boolean)
      .sort((a, b) => {
        if (a.category !== b.category) return a.category.localeCompare(b.category)
        return (b.atk || 0) - (a.atk || 0)
      })
  }, [deckIds])

  const isDeckValid =
    deckStats.total >= GAME_CFG.DECK_MIN_CARDS && deckStats.total <= GAME_CFG.DECK_MAX_CARDS

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Cột Trái: Danh sách bài đang có trong Bộ Bài xuất trận */}
      <div className="xl:col-span-5 space-y-4">
        <div className="rounded-2xl border border-amber-500/30 bg-slate-900/90 p-5 space-y-4 sticky top-20">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div>
              <h2 className="font-cinzel text-xl font-black text-amber-300 flex items-center gap-2">
                <Layers className="w-5 h-5 text-amber-400" />
                Bộ Bài Xuất Trận ({deckStats.total}/{GAME_CFG.DECK_MAX_CARDS})
              </h2>
              <p className="text-xs text-slate-400">
                Chuẩn Speed Duel: {GAME_CFG.DECK_MIN_CARDS} - {GAME_CFG.DECK_MAX_CARDS} lá • Tối đa {GAME_CFG.MAX_COPIES_PER_CARD} lá trùng
              </p>
            </div>

            {isDeckValid ? (
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Hợp Lệ
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Cần ít nhất {GAME_CFG.DECK_MIN_CARDS} lá
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded-xl bg-amber-950/40 border border-amber-600/30">
              <div className="text-xs text-amber-300 font-bold">Quái Thú</div>
              <div className="text-lg font-black text-white">{deckStats.monsters}</div>
            </div>
            <div className="p-2 rounded-xl bg-emerald-950/40 border border-emerald-600/30">
              <div className="text-xs text-emerald-300 font-bold">Phép Thuật</div>
              <div className="text-lg font-black text-white">{deckStats.spells}</div>
            </div>
            <div className="p-2 rounded-xl bg-rose-950/40 border border-rose-600/30">
              <div className="text-xs text-rose-300 font-bold">Cạm Bẫy</div>
              <div className="text-lg font-black text-white">{deckStats.traps}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleAutoBuildDeck}
              className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 hover:brightness-110 transition shadow"
            >
              <Wand2 className="w-4 h-4" />
              <span>Tự Động Xếp Bộ Mạnh Nhất</span>
            </button>
            <button
              onClick={() => onUpdateDeck(STARTER_DECK_IDS)}
              className="py-2 px-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center gap-1 transition"
              title="Khôi phục Bộ Bài Khởi Đầu"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Mặc Định</span>
            </button>
            <button
              onClick={() => onUpdateDeck([])}
              className="py-2 px-2.5 rounded-xl border border-rose-500/30 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 text-xs transition"
              title="Xóa toàn bộ bài trong Deck"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="max-h-[470px] overflow-y-auto space-y-2 pr-1">
            {uniqueDeckCards.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs">
                Bộ bài đang trống. Hãy chọn thẻ bài từ Kho Bài bên phải hoặc nhấn "Tự Động Xếp Bộ Mạnh Nhất"!
              </div>
            ) : (
              uniqueDeckCards.map(card => {
                const countInDeck = deckCounts[card.id] || 0
                const ownedCount = collection[card.id] || 0
                return (
                  <div
                    key={card.id}
                    className="flex items-center justify-between gap-2 p-2 rounded-xl border border-slate-800 bg-slate-950/80 hover:border-amber-500/40 transition"
                  >
                    <div
                      onClick={() => onInspectCard(card)}
                      className="flex items-center gap-2.5 flex-1 min-w-0 cursor-pointer"
                    >
                      <img
                        src={card.imageUrl}
                        alt={card.name}
                        className="w-10 h-12 rounded object-cover border border-amber-400/40 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-xs text-amber-100 truncate">
                            {card.vietnameseName}
                          </span>
                          <span className={`text-[9px] px-1 rounded border font-bold ${RARITY_CONFIG[card.rarity].badgeClass}`}>
                            {card.rarity}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-2">
                          <span>{card.category}</span>
                          {card.category === 'MONSTER' && (
                            <span className="text-amber-300 font-semibold">
                              Lv.{card.level} • ATK {card.atk} / DEF {card.def}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => removeCardFromDeck(card.id)}
                        className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-rose-600 text-white flex items-center justify-center transition"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center font-black text-xs text-amber-300">
                        {countInDeck}/{Math.min(ownedCount, GAME_CFG.MAX_COPIES_PER_CARD)}
                      </span>
                      <button
                        onClick={() => addCardToDeck(card.id)}
                        disabled={
                          countInDeck >= GAME_CFG.MAX_COPIES_PER_CARD ||
                          countInDeck >= ownedCount ||
                          deckIds.length >= GAME_CFG.DECK_MAX_CARDS
                        }
                        className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-emerald-600 disabled:opacity-30 text-white flex items-center justify-center transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>

      {/* Cột Phải: Kho Thẻ Bài & Xưởng Chế Tạo (Craft) */}
      <div className="xl:col-span-7 space-y-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-cinzel text-xl font-black text-white">
                Kho Thẻ Bài & Xưởng Chế Tạo Ngàn Năm
              </h2>
              <p className="text-xs text-slate-400">
                Nhấn <span className="text-emerald-400 font-semibold">+ Vào Bộ</span> để đưa bài vào Deck, hoặc <span className="text-amber-400 font-semibold">Chế Tạo (Craft)</span> bằng Gems nếu chưa mở trúng!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Tìm tên bài (Rồng Trắng, Mirror Force...)"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value as 'ALL' | CardCategory)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
              >
                <option value="ALL">Tất cả loại bài</option>
                <option value="MONSTER">Quái Thú (Monster)</option>
                <option value="SPELL">Phép Thuật (Spell)</option>
                <option value="TRAP">Cạm Bẫy (Trap)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={rarityFilter}
                onChange={e => setRarityFilter(e.target.value as 'ALL' | CardRarity)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
              >
                <option value="ALL">Mọi độ hiếm</option>
                <option value="SCR">Secret Rare (SCR)</option>
                <option value="UR">Ultra Rare (UR)</option>
                <option value="SR">Super Rare (SR)</option>
                <option value="R">Rare (R)</option>
                <option value="N">Common (N)</option>
              </select>
            </div>

            <div className="md:col-span-2 flex items-center">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyOwned}
                  onChange={e => setOnlyOwned(e.target.checked)}
                  className="rounded border-slate-700 text-amber-500 focus:ring-amber-500"
                />
                <span>Đã sở hữu</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-2 justify-items-center">
            {filteredCatalog.map(card => {
              const owned = collection[card.id] || 0
              const inDeck = deckCounts[card.id] || 0
              const craftCost = CRAFT_COST[card.rarity]
              const canAdd =
                owned > inDeck &&
                inDeck < GAME_CFG.MAX_COPIES_PER_CARD &&
                deckIds.length < GAME_CFG.DECK_MAX_CARDS

              return (
                <div
                  key={card.id}
                  className="flex flex-col items-center gap-2 p-2.5 rounded-2xl border border-slate-800/90 bg-slate-950/60 hover:border-slate-700 transition w-full"
                >
                  <Card
                    card={card}
                    size="sm"
                    count={owned}
                    inDeckCount={inDeck}
                    onClick={() => onInspectCard(card)}
                  />

                  <div className="w-full flex items-center gap-1.5 mt-1">
                    <button
                      onClick={() => addCardToDeck(card.id)}
                      disabled={!canAdd}
                      className={`flex-1 py-1.5 px-2 rounded-lg font-bold text-[11px] flex items-center justify-center gap-1 transition ${
                        canAdd
                          ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>
                        {owned === 0
                          ? 'Chưa Có'
                          : inDeck >= GAME_CFG.MAX_COPIES_PER_CARD
                          ? `Tối Đa ${GAME_CFG.MAX_COPIES_PER_CARD}`
                          : 'Vào Bộ'}
                      </span>
                    </button>

                    <button
                      onClick={() => onCraftCard(card, craftCost)}
                      disabled={gems < craftCost}
                      title={`Chế tạo 1 bản sao ${card.vietnameseName} với ${craftCost} Gems`}
                      className={`py-1.5 px-2 rounded-lg font-bold text-[10px] flex items-center gap-1 border transition ${
                        gems >= craftCost
                          ? 'border-amber-500/50 bg-amber-500/15 hover:bg-amber-500/30 text-amber-300'
                          : 'border-slate-800 bg-slate-900 text-slate-600 cursor-not-allowed'
                      }`}
                    >
                      <Hammer className="w-3 h-3" />
                      <span>{craftCost}</span>
                      <Gem className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
