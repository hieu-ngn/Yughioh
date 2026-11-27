// ============================================================================
// HỘP THOẠI PHÓNG TO XEM CHI TIẾT LÁ BÀI (src/ui/CardModal.tsx)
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
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="max-w-lg w-full rounded-3xl border-2 border-amber-400/80 bg-slate-900 p-6 shadow-2xl space-y-5 relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white flex items-center justify-center transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <Card card={card} size="md" showDescription={false} />

          <div className="flex-1 space-y-3 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-[10px] px-2 py-0.5 rounded border font-bold ${RARITY_CONFIG[card.rarity].badgeClass}`}>
                {RARITY_CONFIG[card.rarity].label}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-amber-300 font-bold">
                {card.category}
              </span>
              {card.attribute && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-950 border border-indigo-500/30 text-indigo-300 font-bold">
                  Hệ: {card.attribute}
                </span>
              )}
            </div>

            <div>
              <h3 className="font-cinzel text-xl font-black text-white">
                {card.vietnameseName}
              </h3>
              <p className="text-xs text-amber-400 font-semibold">{card.name}</p>
            </div>

            {card.category === 'MONSTER' && (
              <div className="flex items-center gap-4 text-xs bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="flex items-center gap-1 text-amber-300 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  Cấp (Level): {card.level}
                </span>
                <span className="text-red-400 font-black">ATK / {card.atk}</span>
                <span className="text-sky-400 font-black">DEF / {card.def}</span>
              </div>
            )}

            <div className="text-xs text-slate-300 bg-slate-950/90 p-3.5 rounded-xl border border-slate-800 leading-relaxed">
              <div className="text-[10px] font-bold text-amber-400 uppercase mb-1">
                [{card.race}]
              </div>
              {card.description}
            </div>

            <div className="text-xs text-slate-400 flex items-center justify-between pt-1">
              <span>Đang sở hữu trong kho: <strong className="text-emerald-400">{ownedCount} lá</strong></span>
              <span>Thuộc gói: <strong className="text-amber-300">{card.packId}</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
