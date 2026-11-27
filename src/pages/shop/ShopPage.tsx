// ============================================================================
// MÀN HÌNH MỞ GÓI BÀI - SHOP / GACHA (src/pages/shop/ShopPage.tsx)
// Quản lý việc chọn gói Booster Pack, hiệu ứng xé gói và tỷ lệ ra bài hiếm
// ============================================================================

import React, { useState } from 'react'
import confetti from 'canvas-confetti'
import { BOOSTER_PACKS, ALL_CARDS, CARD_MAP } from '../../db'
import { GAME_CFG } from '../../cfg/gameCfg'
import { BoosterPack, YugiohCard, CardRarity } from '../../types/game'
import { Card, RARITY_CONFIG } from '../../ui/Card'
import { sfx } from '../../utils/sfx'
import { PackageOpen, Sparkles, Gem, RotateCcw, Eye, CheckCircle2, HelpCircle } from 'lucide-react'

interface ShopPageProps {
  gems: number
  collection: Record<string, number>
  onOpenPack: (cost: number, cards: YugiohCard[]) => void
  onAddFreeGems: () => void
  onInspectCard: (card: YugiohCard) => void
}

export const ShopPage: React.FC<ShopPageProps> = ({
  gems,
  collection,
  onOpenPack,
  onAddFreeGems,
  onInspectCard
}) => {
  const [selectedPack, setSelectedPack] = useState<BoosterPack>(BOOSTER_PACKS[0])
  const [openedCards, setOpenedCards] = useState<YugiohCard[] | null>(null)
  const [revealedIndices, setRevealedIndices] = useState<number[]>([])
  const [isOpeningAnim, setIsOpeningAnim] = useState(false)

  // Quay ngẫu nhiên 1 lá bài từ gói đã chọn theo tỷ lệ độ hiếm
  const rollCardFromPack = (packId: BoosterPack['id'], guaranteedRareOrHigher: boolean): YugiohCard => {
    const packPool = ALL_CARDS.filter(c => c.packId === packId)
    const roll = Math.random() * 100

    let targetRarity: CardRarity = 'N'
    if (guaranteedRareOrHigher) {
      if (roll < 8) targetRarity = 'SCR'
      else if (roll < 28) targetRarity = 'UR'
      else if (roll < 60) targetRarity = 'SR'
      else targetRarity = 'R'
    } else {
      if (roll < 3) targetRarity = 'SCR'
      else if (roll < 13) targetRarity = 'UR'
      else if (roll < 32) targetRarity = 'SR'
      else if (roll < 60) targetRarity = 'R'
      else targetRarity = 'N'
    }

    let candidates = packPool.filter(c => c.rarity === targetRarity)
    if (candidates.length === 0) {
      candidates = packPool
    }
    return candidates[Math.floor(Math.random() * candidates.length)]
  }

  const handleBuyPack = (pack: BoosterPack) => {
    if (gems < pack.price || isOpeningAnim) return

    setIsOpeningAnim(true)
    setOpenedCards(null)
    setRevealedIndices([])

    setTimeout(() => {
      const drawn: YugiohCard[] = Array.from({ length: GAME_CFG.CARDS_PER_PACK }).map((_, idx) =>
        rollCardFromPack(pack.id, idx === GAME_CFG.CARDS_PER_PACK - 1)
      )

      setOpenedCards(drawn)
      onOpenPack(pack.price, drawn)
      setIsOpeningAnim(false)
    }, 650)
  }

  const revealCard = (index: number) => {
    if (!openedCards || revealedIndices.includes(index)) return
    const next = [...revealedIndices, index]
    setRevealedIndices(next)

    const card = openedCards[index]
    if (card.rarity === 'UR' || card.rarity === 'SCR') {
      sfx.playMagic()
      confetti({
        particleCount: card.rarity === 'SCR' ? 90 : 45,
        spread: 70,
        origin: { y: 0.6 }
      })
    } else {
      sfx.playDraw()
    }
  }

  const revealAll = () => {
    if (!openedCards) return
    setRevealedIndices(openedCards.map((_, idx) => idx))
    const hasHighRarity = openedCards.some(c => c.rarity === 'UR' || c.rarity === 'SCR')
    if (hasHighRarity) {
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 }
      })
    }
  }

  const packPoolCards = ALL_CARDS.filter(c => c.packId === selectedPack.id)

  return (
    <div className="space-y-8">
      {/* Danh sách 3 Gói Bài Booster Packs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {BOOSTER_PACKS.map(pack => {
          const isSelected = selectedPack.id === pack.id
          const coverCard = CARD_MAP[pack.coverCardId]
          return (
            <div
              key={pack.id}
              onClick={() => setSelectedPack(pack)}
              className={`relative rounded-2xl border-2 p-5 cursor-pointer transition-all overflow-hidden ${
                isSelected
                  ? 'border-amber-400 bg-slate-900/95 shadow-2xl shadow-amber-500/20 -translate-y-1'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-600'
              }`}
            >
              <div className={`absolute -right-8 -top-8 w-36 h-36 rounded-full bg-gradient-to-br ${pack.accentColor} opacity-25 blur-2xl pointer-events-none`} />

              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <span className="inline-block text-[10px] font-black tracking-widest uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {pack.badgeText}
                  </span>
                  <h3 className="font-cinzel text-xl font-black text-white">{pack.name}</h3>
                  <p className="text-xs font-semibold text-amber-300">{pack.subtitle}</p>
                  <p className="text-xs text-slate-400 leading-relaxed pt-1">{pack.description}</p>
                </div>

                {coverCard && (
                  <div className="w-20 h-28 rounded-lg border border-amber-400/50 overflow-hidden shrink-0 shadow-lg bg-slate-950">
                    <img
                      src={coverCard.imageUrl}
                      alt={coverCard.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold text-sm">
                  <Gem className="w-4 h-4 fill-amber-400/30" />
                  <span>{pack.price} Gems / {GAME_CFG.CARDS_PER_PACK} Lá</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedPack(pack)
                    handleBuyPack(pack)
                  }}
                  disabled={gems < pack.price || isOpeningAnim}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
                    gems >= pack.price
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 hover:brightness-110 shadow-lg shadow-amber-500/25'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <PackageOpen className="w-4 h-4" />
                  <span>Xé Gói Bài Ngay</span>
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Sân Khấu Bóc Gói Bài */}
      <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-b from-slate-900/90 via-slate-950 to-slate-900/90 p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <h2 className="font-cinzel text-2xl font-black text-amber-300 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-400" />
              Đài Triệu Hồi Gói Bài: {selectedPack.name}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Mỗi gói bài gồm {GAME_CFG.CARDS_PER_PACK} lá • Lá cuối cam kết 100% từ <span className="text-sky-300 font-semibold">Rare (R)</span> tới <span className="text-amber-300 font-semibold">Secret Rare (SCR)</span>!
            </p>
          </div>

          <div className="flex items-center gap-3">
            {gems < selectedPack.price && (
              <button
                onClick={onAddFreeGems}
                className="px-3.5 py-2 rounded-xl border border-emerald-500/50 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <Gem className="w-4 h-4" />
                <span>+{GAME_CFG.FREE_GEM_GIFT} Gems Trợ Cấp Pharaoh</span>
              </button>
            )}

            {openedCards && revealedIndices.length < openedCards.length && (
              <button
                onClick={revealAll}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-purple-600/30 transition"
              >
                <Eye className="w-4 h-4" />
                <span>Lật Tất Cả ({openedCards.length - revealedIndices.length})</span>
              </button>
            )}

            <button
              onClick={() => handleBuyPack(selectedPack)}
              disabled={gems < selectedPack.price || isOpeningAnim}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-xs flex items-center gap-2 hover:brightness-110 disabled:opacity-40 transition shadow-lg shadow-amber-500/20"
            >
              <RotateCcw className={`w-4 h-4 ${isOpeningAnim ? 'animate-spin' : ''}`} />
              <span>Mở Tiếp ({selectedPack.price} Gems)</span>
            </button>
          </div>
        </div>

        <div className="min-h-[320px] flex flex-col items-center justify-center py-8">
          {isOpeningAnim && (
            <div className="flex flex-col items-center gap-4 animate-pulse">
              <div className={`w-44 h-64 rounded-2xl bg-gradient-to-br ${selectedPack.accentColor} border-2 border-amber-300 shadow-2xl shadow-amber-500/50 flex flex-col items-center justify-center p-4 text-center animate-bounce`}>
                <Sparkles className="w-12 h-12 text-amber-200 mb-2" />
                <span className="font-cinzel font-black text-white text-base">{selectedPack.name}</span>
                <span className="text-[10px] text-amber-200 mt-2">ĐANG GIẢI ẤN NGÀN NĂM...</span>
              </div>
            </div>
          )}

          {!isOpeningAnim && !openedCards && (
            <div className="text-center max-w-md space-y-4">
              <div
                onClick={() => handleBuyPack(selectedPack)}
                className={`mx-auto w-44 h-60 rounded-2xl bg-gradient-to-br ${selectedPack.accentColor} p-4 border-2 border-amber-400/80 shadow-2xl flex flex-col items-center justify-between cursor-pointer hover:scale-105 transition-transform`}
              >
                <span className="text-[10px] font-black bg-black/60 text-amber-300 px-2 py-0.5 rounded-full">
                  {selectedPack.code}
                </span>
                <div className="text-center">
                  <Sparkles className="w-10 h-10 text-amber-300 mx-auto mb-2" />
                  <h4 className="font-cinzel font-black text-white text-lg leading-tight">{selectedPack.name}</h4>
                </div>
                <span className="w-full py-1.5 rounded-lg bg-amber-400 text-slate-950 font-black text-xs">
                  NHẤN ĐỂ XÉ GÓI ({selectedPack.price} GEMS)
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Nhấn vào gói bài phía trên để bóc {GAME_CFG.CARDS_PER_PACK} thẻ bài ngẫu nhiên và bổ sung vào Kho Bài của bạn!
              </p>
            </div>
          )}

          {!isOpeningAnim && openedCards && (
            <div className="w-full space-y-6">
              <div className="flex flex-wrap items-center justify-center gap-6">
                {openedCards.map((card, idx) => {
                  const isRevealed = revealedIndices.includes(idx)
                  const ownedCount = collection[card.id] || 0
                  return (
                    <div key={`${card.id}-${idx}`} className="flex flex-col items-center gap-2">
                      {!isRevealed ? (
                        <div className="relative group" onClick={() => revealCard(idx)}>
                          <Card
                            card={card}
                            size="md"
                            faceDown={true}
                            badgeText="NHẤN ĐỂ LẬT"
                          />
                          {(card.rarity === 'UR' || card.rarity === 'SCR') && (
                            <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-amber-400 via-pink-500 to-cyan-400 opacity-70 blur-md -z-10 animate-pulse" />
                          )}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 animate-fadeIn">
                          <Card
                            card={card}
                            size="md"
                            onClick={() => onInspectCard(card)}
                          />
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${RARITY_CONFIG[card.rarity].badgeClass}`}>
                              {RARITY_CONFIG[card.rarity].label}
                            </span>
                            <span className="text-[10px] text-emerald-400 bg-emerald-950/80 border border-emerald-600/40 px-2 py-0.5 rounded flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> Sở hữu: {ownedCount}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Danh sách các lá bài nằm trong gói bài đang chọn */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-cinzel text-lg font-bold text-slate-200 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-400" />
            Danh Sách Thẻ Bài Có Trong Gói "{selectedPack.name}" ({packPoolCards.length} lá)
          </h3>
          <span className="text-xs text-slate-400">Nhấn vào bất kỳ thẻ bài nào để xem chi tiết</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 justify-items-center">
          {packPoolCards.map(card => (
            <Card
              key={card.id}
              card={card}
              size="sm"
              count={collection[card.id] || 0}
              onClick={() => onInspectCard(card)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
