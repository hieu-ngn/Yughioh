// ============================================================================
// MÀN HÌNH GACHA MỞ GÓI BÀI PIXEL H5 (src/pages/shop/ShopPage.tsx)
// Tông màu tươi sáng, rực rỡ như cửa hàng Gacha Yu-Gi-Oh! H5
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

  const rollCardFromPack = (packId: BoosterPack['id'], guaranteedRareOrHigher: boolean): YugiohCard => {
    const packPool = ALL_CARDS.filter(c => c.packId === packId)
    const roll = Math.random() * 100

    let targetRarity: CardRarity = 'N'
    if (guaranteedRareOrHigher) {
      if (roll < 10) targetRarity = 'SCR'
      else if (roll < 32) targetRarity = 'UR'
      else if (roll < 65) targetRarity = 'SR'
      else targetRarity = 'R'
    } else {
      if (roll < 4) targetRarity = 'SCR'
      else if (roll < 15) targetRarity = 'UR'
      else if (roll < 35) targetRarity = 'SR'
      else if (roll < 62) targetRarity = 'R'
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

    sfx.playMagic()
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
    }, 600)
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
    sfx.playMagic()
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
      {/* 3 Gói Bài Booster Packs Pixel H5 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {BOOSTER_PACKS.map(pack => {
          const isSelected = selectedPack.id === pack.id
          const coverCard = CARD_MAP[pack.coverCardId]
          return (
            <div
              key={pack.id}
              onClick={() => {
                sfx.playClick()
                setSelectedPack(pack)
              }}
              className={`pixel-box p-5 cursor-pointer transition-all ${
                isSelected
                  ? 'bg-yellow-200 -translate-y-1 ring-4 ring-rose-500'
                  : 'bg-white hover:bg-amber-50'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <span className="inline-block text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded bg-slate-900 text-yellow-300">
                    {pack.badgeText}
                  </span>
                  <h3 className="text-xl font-black text-slate-950">{pack.name}</h3>
                  <p className="text-xs font-extrabold text-rose-700">{pack.subtitle}</p>
                  <p className="text-xs font-semibold text-slate-700 leading-relaxed pt-1">{pack.description}</p>
                </div>

                {coverCard && (
                  <div className="w-20 h-28 rounded-lg border-2 border-slate-900 overflow-hidden shrink-0 shadow bg-slate-900">
                    <img
                      src={coverCard.imageUrl}
                      alt={coverCard.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="mt-5 pt-3 border-t-2 border-slate-900/20 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-amber-900 font-black text-sm">
                  <Gem className="w-4 h-4 text-rose-600 fill-rose-400" />
                  <span>{pack.price} Gems / {GAME_CFG.CARDS_PER_PACK} Lá</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedPack(pack)
                    handleBuyPack(pack)
                  }}
                  disabled={gems < pack.price || isOpeningAnim}
                  className={`px-4 py-2 rounded font-black text-xs pixel-btn flex items-center gap-1.5 ${
                    gems >= pack.price
                      ? 'bg-rose-500 hover:bg-rose-400 text-white'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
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

      {/* Sân Khấu Bóc Gói Bài Pixel H5 */}
      <div className="pixel-box bg-gradient-to-b from-amber-100 via-yellow-50 to-sky-100 p-6 md:p-8 relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b-2 border-slate-900">
          <div>
            <h2 className="text-2xl font-black text-slate-950 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-rose-600" />
              Đài Triệu Hồi Gacha H5: {selectedPack.name}
            </h2>
            <p className="text-xs font-bold text-slate-700 mt-1">
              Mỗi gói gồm {GAME_CFG.CARDS_PER_PACK} lá • Lá thứ 5 cam kết 100% từ <span className="text-blue-700">Rare (R)</span> tới <span className="text-rose-600">SSR (Thần Thánh)</span>!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onAddFreeGems}
              className="px-3.5 py-2 rounded bg-emerald-300 hover:bg-emerald-200 text-slate-950 text-xs font-black pixel-btn flex items-center gap-1.5"
            >
              <Gem className="w-4 h-4 text-emerald-900" />
              <span>+{GAME_CFG.FREE_GEM_GIFT} Gems Quà Pharaoh</span>
            </button>

            {openedCards && revealedIndices.length < openedCards.length && (
              <button
                onClick={revealAll}
                className="px-4 py-2 rounded bg-purple-400 hover:bg-purple-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1.5"
              >
                <Eye className="w-4 h-4" />
                <span>Lật Tất Cả ({openedCards.length - revealedIndices.length})</span>
              </button>
            )}

            <button
              onClick={() => handleBuyPack(selectedPack)}
              disabled={gems < selectedPack.price || isOpeningAnim}
              className="px-5 py-2 rounded bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-2 disabled:opacity-40"
            >
              <RotateCcw className={`w-4 h-4 ${isOpeningAnim ? 'animate-spin' : ''}`} />
              <span>Bóc Tiếp ({selectedPack.price} Gems)</span>
            </button>
          </div>
        </div>

        <div className="min-h-[320px] flex flex-col items-center justify-center py-8">
          {isOpeningAnim && (
            <div className="flex flex-col items-center gap-4">
              <div className={`w-44 h-64 rounded-xl bg-gradient-to-br ${selectedPack.accentColor} pixel-box flex flex-col items-center justify-center p-4 text-center animate-bounce`}>
                <Sparkles className="w-12 h-12 text-yellow-300 mb-2" />
                <span className="font-black text-white text-base">{selectedPack.name}</span>
                <span className="text-[10px] font-bold text-yellow-200 mt-2">ĐANG TRIỆU HỒI H5...</span>
              </div>
            </div>
          )}

          {!isOpeningAnim && !openedCards && (
            <div className="text-center max-w-md space-y-4">
              <div
                onClick={() => handleBuyPack(selectedPack)}
                className={`mx-auto w-44 h-60 rounded-xl bg-gradient-to-br ${selectedPack.accentColor} p-4 pixel-box flex flex-col items-center justify-between cursor-pointer hover:scale-105 transition-transform`}
              >
                <span className="text-[10px] font-black bg-yellow-300 border border-slate-900 text-slate-950 px-2 py-0.5 rounded">
                  {selectedPack.code}
                </span>
                <div className="text-center">
                  <Sparkles className="w-10 h-10 text-yellow-300 mx-auto mb-2" />
                  <h4 className="font-black text-white text-lg leading-tight drop-shadow">{selectedPack.name}</h4>
                </div>
                <span className="w-full py-1.5 rounded bg-yellow-300 border-2 border-slate-900 text-slate-950 font-black text-xs">
                  BẤM ĐỂ XÉ GÓI ({selectedPack.price} GEMS)
                </span>
              </div>
              <p className="text-xs font-bold text-slate-700">
                Bấm vào gói bài phía trên để bóc {GAME_CFG.CARDS_PER_PACK} thẻ bài H5 ngẫu nhiên!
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
                            badgeText="BẤM ĐỂ LẬT"
                          />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <Card
                            card={card}
                            size="md"
                            onClick={() => onInspectCard(card)}
                          />
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[10px] font-black px-2 py-0.5 rounded border-2 ${RARITY_CONFIG[card.rarity].badgeClass}`}>
                              HẠNG {RARITY_CONFIG[card.rarity].label}
                            </span>
                            <span className="text-[10px] font-black text-slate-950 bg-emerald-300 border-2 border-slate-900 px-2 py-0.5 rounded flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> Có: {ownedCount}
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

      {/* Danh sách thẻ bài có trong gói */}
      <div className="pixel-box bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-black text-slate-950 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-rose-600" />
            Danh Sách Thẻ Bài H5 Trong Gói "{selectedPack.name}" ({packPoolCards.length} lá)
          </h3>
          <span className="text-xs font-bold text-slate-600">Bấm vào bất kỳ thẻ bài nào để xem chi tiết</span>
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
