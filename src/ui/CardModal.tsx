// ============================================================================
// HỘP THOẠI PHÓNG TO XEM CHI TIẾT LÁ BÀI PIXEL H5 (src/ui/CardModal.tsx)
// Hiện ra khi người chơi bấm vào bất kỳ lá bài nào để đọc kỹ hiệu ứng
// ============================================================================

import React from 'react'
import { YugiohCard } from '../types/game'
import { Card, RARITY_CONFIG } from './Card'
import { X, Star } from 'lucide-react'

interface CardModalProps {
  card: YugiohCard | null
  ownedCount: number
  onClose: () => void
}

export const CardModal: React.FC<CardModalProps> = ({ card, ownedCount, onClose }) => {
  if (!card) return null

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="max-w-lg w-full pixel-box bg-amber-50 p-6 space-y-5 relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded bg-rose-500 hover:bg-rose-400 border-2 border-slate-900 text-white flex items-center justify-center transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <Card card={card} size="md" showDescription={false} />

          <div className="flex-1 space-y-3 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-[10px] px-2 py-0.5 rounded border-2 font-black ${RARITY_CONFIG[card.rarity].badgeClass}`}>
                HẠNG: {RARITY_CONFIG[card.rarity].label}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-yellow-300 border-2 border-slate-900 text-slate-950 font-black">
                {card.category}
              </span>
              {card.attribute && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-sky-200 border-2 border-slate-900 text-slate-950 font-black">
                  Hệ: {card.attribute}
                </span>
              )}
            </div>

            <div>
              <h3 className="text-xl font-black text-slate-950">
                {card.vietnameseName}
              </h3>
              <p className="text-xs text-rose-700 font-bold">{card.name}</p>
            </div>

            {card.category === 'MONSTER' && (
              <div className="flex items-center gap-4 text-xs bg-white p-2.5 rounded-lg border-2 border-slate-900">
                <span className="flex items-center gap-1 text-amber-700 font-black">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-slate-900" />
                  Cấp: {card.level}
                </span>
                <span className="text-rose-700 font-black">ATK / {card.atk}</span>
                <span className="text-sky-700 font-black">DEF / {card.def}</span>
              </div>
            )}

            <div className="text-xs text-slate-900 font-semibold bg-white p-3.5 rounded-lg border-2 border-slate-900 leading-relaxed">
              <div className="text-[10px] font-black text-rose-700 uppercase mb-1">
                [{card.race}]
              </div>
              {card.description}
            </div>

            <div className="text-xs font-bold text-slate-700 flex items-center justify-between pt-1">
              <span>Đang sở hữu trong kho: <strong className="text-emerald-700">{ownedCount} lá</strong></span>
              <span>Thuộc gói: <strong className="text-rose-700">{card.packId}</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
