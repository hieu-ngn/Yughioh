// ============================================================================
// MÀN HÌNH QUẢN LÝ BỘ BÀI & TRA CỨU YGOPRODECK API TRỰC TIẾP (src/pages/deck/DeckPage.tsx)
// Hỗ trợ 121 lá bài Cốt Truyện Chính Anime + Cổng tìm kiếm trực tiếp 13.000+ lá từ YGOPRODeck API
// ============================================================================

import React, { useState, useMemo } from 'react'
import { ALL_CARDS, CARD_MAP, STARTER_DECK_IDS, registerYgoproCard } from '../../db'
import { GAME_CFG, CRAFT_COST } from '../../cfg/gameCfg'
import { YugiohCard, CardCategory, CardRarity } from '../../types/game'
import { Card, RARITY_CONFIG } from '../../ui/Card'
import { sfx } from '../../utils/sfx'
import {
  searchYgoproCards,
  convertYgoproToGameCard,
  YgoproApiCard
} from '../../utils/ygoproApi'
import {
  Layers,
  Search,
  Plus,
  Minus,
  Trash2,
  Wand2,
  RotateCcw,
  Hammer,
  CheckCircle2,
  AlertTriangle,
  Globe,
  Download,
  Loader2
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
  const [catalogVersion, setCatalogVersion] = useState(0)

  // Trạng thái tìm kiếm trực tiếp trên YGOPRODeck API v7
  const [apiSearchTerm, setApiSearchTerm] = useState('')
  const [apiLoading, setApiLoading] = useState(false)
  const [apiResults, setApiResults] = useState<YugiohCard[]>([])
  const [apiError, setApiError] = useState<string | null>(null)

  const handleSearchOnlineApi = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!apiSearchTerm.trim()) return

    setApiLoading(true)
    setApiError(null)
    try {
      const rawList: YgoproApiCard[] = await searchYgoproCards(apiSearchTerm, 12)
      if (rawList.length === 0) {
        setApiResults([])
        setApiError(`Không tìm thấy thẻ bài nào khớp với "${apiSearchTerm}" trên YGOPRODeck API.`)
      } else {
        const converted = rawList.map(item => convertYgoproToGameCard(item))
        setApiResults(converted)
      }
    } catch {
      setApiError('Không thể kết nối tới db.ygoprodeck.com. Vui lòng kiểm tra mạng!')
    } finally {
      setApiLoading(false)
    }
  }

  const handleImportFromApi = (card: YugiohCard) => {
    sfx.playMagic()
    registerYgoproCard(card)
    onCraftCard(card, 0) // Nhập miễn phí 1 bản sao vào Kho Bài
    setCatalogVersion(v => v + 1)
  }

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
  }, [deckIds, catalogVersion])

  const addCardToDeck = (cardId: string) => {
    const owned = collection[cardId] || 0
    const inDeck = deckCounts[cardId] || 0
    if (deckIds.length >= GAME_CFG.DECK_MAX_CARDS) return
    if (inDeck >= GAME_CFG.MAX_COPIES_PER_CARD || inDeck >= owned) return
    sfx.playClick()
    onUpdateDeck([...deckIds, cardId])
  }

  const removeCardFromDeck = (cardId: string) => {
    const idx = deckIds.indexOf(cardId)
    if (idx === -1) return
    sfx.playClick()
    const next = [...deckIds]
    next.splice(idx, 1)
    onUpdateDeck(next)
  }

  const handleAutoBuildDeck = () => {
    sfx.playMagic()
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
  }, [categoryFilter, rarityFilter, onlyOwned, searchQuery, collection, catalogVersion])

  const uniqueDeckCards = useMemo(() => {
    const ids = Array.from(new Set(deckIds))
    return ids
      .map(id => CARD_MAP[id])
      .filter(Boolean)
      .sort((a, b) => {
        if (a.category !== b.category) return a.category.localeCompare(b.category)
        return (b.atk || 0) - (a.atk || 0)
      })
  }, [deckIds, catalogVersion])

  const isDeckValid =
    deckStats.total >= GAME_CFG.DECK_MIN_CARDS && deckStats.total <= GAME_CFG.DECK_MAX_CARDS

  return (
    <div className="space-y-6">
      {/* CỔNG KẾT NỐI TRỰC TIẾP YGOPRODECK API V7 */}
      <div className="pixel-box bg-gradient-to-r from-sky-200 via-cyan-100 to-amber-100 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-slate-900 text-cyan-300 font-pixel text-[9px]">
              <Globe className="w-3 h-3" /> YGOPRODECK API V7 CONNECTED
            </span>
            <h2 className="text-xl font-black text-slate-950 mt-1">
              🌐 Tra Cứu & Tải Bài Trực Tiếp Từ YGOPRODeck API (13.000+ Lá Bài)
            </h2>
            <p className="text-xs font-bold text-slate-700">
              Ngoài <strong>{ALL_CARDS.length} lá bài Cốt Truyện Chính Anime</strong> đã cài sẵn bên dưới, bạn có thể gõ tên tiếng Anh của bất kỳ lá bài Yu-Gi-Oh! nào (VD: <em>Silent Magician, Timeaus, Mirror Wall, Red-Eyes...</em>) để tải trực tiếp từ <code>db.ygoprodeck.com</code> vào Kho bài!
            </p>
          </div>

          <form onSubmit={handleSearchOnlineApi} className="flex items-center gap-2 w-full md:w-auto">
            <input
              type="text"
              value={apiSearchTerm}
              onChange={e => setApiSearchTerm(e.target.value)}
              placeholder="Gõ tên tiếng Anh (VD: Silent Magician)..."
              className="w-full md:w-72 px-3.5 py-2 rounded-lg bg-white border-2 border-slate-900 text-xs font-bold text-slate-950 focus:outline-none"
            />
            <button
              type="submit"
              disabled={apiLoading}
              className="px-4 py-2 rounded-lg bg-rose-500 hover:bg-rose-400 text-white font-black text-xs pixel-btn flex items-center gap-1.5 shrink-0"
            >
              {apiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              <span>Tìm YGOPRODeck</span>
            </button>
          </form>
        </div>

        {apiError && (
          <div className="p-3 rounded-lg bg-rose-200 border-2 border-slate-900 text-xs font-black text-rose-950">
            ⚠️ {apiError}
          </div>
        )}

        {apiResults.length > 0 && (
          <div className="space-y-3 pt-2 border-t-2 border-slate-900/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-900">
                ✨ Kết quả từ YGOPRODeck API ({apiResults.length} lá bài):
              </span>
              <button
                onClick={() => setApiResults([])}
                className="text-xs font-black text-rose-700 underline"
              >
                Đóng kết quả API
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 justify-items-center">
              {apiResults.map(apiCard => {
                const owned = collection[apiCard.id] || 0
                return (
                  <div
                    key={`api-${apiCard.ygoproId}`}
                    className="flex flex-col items-center gap-2 p-2 rounded-xl bg-white border-2 border-slate-900 w-full"
                  >
                    <Card
                      card={apiCard}
                      size="sm"
                      count={owned}
                      onClick={() => onInspectCard(apiCard)}
                    />
                    <button
                      onClick={() => handleImportFromApi(apiCard)}
                      className="w-full py-1.5 px-2 rounded bg-amber-400 hover:bg-amber-300 border-2 border-slate-900 text-slate-950 font-black text-[11px] flex items-center justify-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>+ Nhập Vào Kho (Free)</span>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* BỘ BÀI XUẤT TRẬN & KHO 121 LÁ BÀI CỐT TRUYỆN CHÍNH ANIME */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Cột Trái: Bộ Bài Xuất Trận */}
        <div className="xl:col-span-5 space-y-4">
          <div className="pixel-box bg-amber-50 p-5 space-y-4 sticky top-20">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-900">
              <div>
                <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-rose-600" />
                  Bộ Bài Xuất Trận ({deckStats.total}/{GAME_CFG.DECK_MAX_CARDS})
                </h2>
                <p className="text-xs font-bold text-slate-700">
                  Chuẩn Anime Duel: {GAME_CFG.DECK_MIN_CARDS} - {GAME_CFG.DECK_MAX_CARDS} lá • Tối đa {GAME_CFG.MAX_COPIES_PER_CARD} lá trùng
                </p>
              </div>

              {isDeckValid ? (
                <span className="px-2.5 py-1 rounded bg-emerald-300 border-2 border-slate-900 text-slate-950 text-xs font-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Hợp Lệ
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded bg-rose-300 border-2 border-slate-900 text-slate-950 text-xs font-black flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Cần {GAME_CFG.DECK_MIN_CARDS} lá
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-lg bg-amber-200 border-2 border-slate-900">
                <div className="text-xs text-slate-900 font-black">Quái Thú</div>
                <div className="text-lg font-black text-slate-950">{deckStats.monsters}</div>
              </div>
              <div className="p-2 rounded-lg bg-emerald-200 border-2 border-slate-900">
                <div className="text-xs text-slate-900 font-black">Phép Thuật</div>
                <div className="text-lg font-black text-slate-950">{deckStats.spells}</div>
              </div>
              <div className="p-2 rounded-lg bg-rose-200 border-2 border-slate-900">
                <div className="text-xs text-slate-900 font-black">Cạm Bẫy</div>
                <div className="text-lg font-black text-slate-950">{deckStats.traps}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleAutoBuildDeck}
                className="flex-1 py-2 px-3 rounded bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs pixel-btn flex items-center justify-center gap-1.5"
              >
                <Wand2 className="w-4 h-4" />
                <span>Tự Xếp Bộ Mạnh Nhất</span>
              </button>
              <button
                onClick={() => onUpdateDeck(STARTER_DECK_IDS)}
                className="py-2 px-3 rounded bg-white hover:bg-slate-200 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Bộ Yugi Gốc</span>
              </button>
              <button
                onClick={() => onUpdateDeck([])}
                className="py-2 px-2.5 rounded bg-rose-400 hover:bg-rose-300 text-slate-950 text-xs pixel-btn"
                title="Xóa toàn bộ bài trong Deck"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[470px] overflow-y-auto space-y-2 pr-1">
              {uniqueDeckCards.length === 0 ? (
                <div className="text-center py-12 text-slate-600 font-bold text-xs">
                  Bộ bài đang trống. Hãy chọn thẻ bài từ Kho Bài bên phải hoặc nhấn "Tự Xếp Bộ Mạnh Nhất"!
                </div>
              ) : (
                uniqueDeckCards.map(card => {
                  const countInDeck = deckCounts[card.id] || 0
                  const ownedCount = collection[card.id] || 0
                  return (
                    <div
                      key={card.id}
                      className="flex items-center justify-between gap-2 p-2 rounded-lg border-2 border-slate-900 bg-white hover:bg-yellow-50 transition"
                    >
                      <div
                        onClick={() => onInspectCard(card)}
                        className="flex items-center gap-2.5 flex-1 min-w-0 cursor-pointer"
                      >
                        <img
                          src={card.imageUrl}
                          alt={card.name}
                          className="w-10 h-12 rounded object-cover border border-slate-900 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="font-black text-xs text-slate-950 truncate">
                              {card.vietnameseName}
                            </span>
                            <span className={`text-[9px] px-1 rounded border font-black ${RARITY_CONFIG[card.rarity].badgeClass}`}>
                              {RARITY_CONFIG[card.rarity].label}
                            </span>
                          </div>
                          <div className="text-[10px] font-bold text-slate-700 flex items-center gap-2">
                            <span>{card.category}</span>
                            {card.category === 'MONSTER' && (
                              <span className="text-rose-700 font-black">
                                Lv.{card.level} • ATK {card.atk} / DEF {card.def}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => removeCardFromDeck(card.id)}
                          className="w-7 h-7 rounded bg-rose-400 hover:bg-rose-300 border-2 border-slate-900 text-slate-950 flex items-center justify-center font-black"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center font-black text-xs text-slate-950">
                          {countInDeck}/{Math.min(ownedCount, GAME_CFG.MAX_COPIES_PER_CARD)}
                        </span>
                        <button
                          onClick={() => addCardToDeck(card.id)}
                          disabled={
                            countInDeck >= GAME_CFG.MAX_COPIES_PER_CARD ||
                            countInDeck >= ownedCount ||
                            deckIds.length >= GAME_CFG.DECK_MAX_CARDS
                          }
                          className="w-7 h-7 rounded bg-emerald-400 hover:bg-emerald-300 disabled:opacity-30 border-2 border-slate-900 text-slate-950 flex items-center justify-center font-black"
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

        {/* Cột Phải: Kho 121 Lá Bài Cốt Truyện Chính Anime */}
        <div className="xl:col-span-7 space-y-4">
          <div className="pixel-box bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-black text-slate-950">
                  Kho Bài Cốt Truyện Chính Yu-Gi-Oh! Duel Monsters ({ALL_CARDS.length} Lá)
                </h2>
                <p className="text-xs font-bold text-slate-700">
                  Toàn bộ thẻ bài lấy trực tiếp từ <strong>YGOPRODeck API</strong> theo danh sách Anime: Yugi, Kaiba, Joey, Pegasus, Mai, Weevil, Mako, Bakura, Marik & Orichalcos!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Tìm trong 121 lá Anime (Orichalcos, Timaeus, Exodia...)"
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-amber-50 border-2 border-slate-900 text-xs font-bold text-slate-950 focus:outline-none focus:bg-yellow-100"
                />
              </div>

              <div className="md:col-span-3">
                <select
                  value={categoryFilter}
                  onChange={e => setCategoryFilter(e.target.value as 'ALL' | CardCategory)}
                  className="w-full px-3 py-2 rounded-lg bg-amber-50 border-2 border-slate-900 text-xs font-bold text-slate-950 focus:outline-none"
                >
                  <option value="ALL">Tất cả ({ALL_CARDS.length})</option>
                  <option value="MONSTER">Quái Thú (82+)</option>
                  <option value="SPELL">Phép Thuật (26+)</option>
                  <option value="TRAP">Cạm Bẫy (13+)</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  value={rarityFilter}
                  onChange={e => setRarityFilter(e.target.value as 'ALL' | CardRarity)}
                  className="w-full px-3 py-2 rounded-lg bg-amber-50 border-2 border-slate-900 text-xs font-bold text-slate-950 focus:outline-none"
                >
                  <option value="ALL">Mọi hạng</option>
                  <option value="SCR">Hạng SSR</option>
                  <option value="UR">Hạng UR</option>
                  <option value="SR">Hạng SR</option>
                  <option value="R">Hạng R</option>
                  <option value="N">Hạng N</option>
                </select>
              </div>

              <div className="md:col-span-2 flex items-center">
                <label className="flex items-center gap-2 text-xs font-black text-slate-900 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={onlyOwned}
                    onChange={e => setOnlyOwned(e.target.checked)}
                    className="rounded border-2 border-slate-900 text-rose-500"
                  />
                  <span>Đã có</span>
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
                    className="flex flex-col items-center gap-2 p-2.5 rounded-xl border-2 border-slate-900 bg-amber-50/70 hover:bg-yellow-100/80 transition w-full"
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
                        className={`flex-1 py-1.5 px-2 rounded border-2 border-slate-900 font-black text-[11px] flex items-center justify-center gap-1 transition ${
                          canAdd
                            ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950'
                            : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>
                          {owned === 0
                            ? 'Chưa Có'
                            : inDeck >= GAME_CFG.MAX_COPIES_PER_CARD
                            ? `Đủ ${GAME_CFG.MAX_COPIES_PER_CARD}`
                            : 'Vào Bộ'}
                        </span>
                      </button>

                      <button
                        onClick={() => {
                          sfx.playMagic()
                          onCraftCard(card, craftCost)
                        }}
                        disabled={gems < craftCost}
                        title={`Chế tạo 1 bản sao ${card.vietnameseName} với ${craftCost} Gems`}
                        className={`py-1.5 px-2 rounded border-2 border-slate-900 font-black text-[10px] flex items-center gap-1 transition ${
                          gems >= craftCost
                            ? 'bg-yellow-300 hover:bg-yellow-200 text-slate-950'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <Hammer className="w-3 h-3" />
                        <span>{craftCost}</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
