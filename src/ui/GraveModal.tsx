// ============================================================================
// HỘP THOẠI XEM MỘ BÀI - GRAVEYARD MODAL (src/ui/GraveModal.tsx)
// Cho phép người chơi bấm vào Mộ Bài của mình hoặc của đối thủ để xem những lá đã chết
// ============================================================================

import React from 'react'
import { YugiohCard } from '../types/game'
import { Card } from './Card'
import { Skull, X } from 'lucide-react'

interface GraveModalProps {
  title: string
  cards: YugiohCard[] | null
  onClose: () => void
  onInspectCard: (card: YugiohCard) => void
}

export const GraveModal: React.FC<GraveModalProps> = ({
  title,
  cards,
  onClose,
  onInspectCard
}) => {
  if (!cards) return null

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="max-w-3xl w-full rounded-3xl border-2 border-purple-500/60 bg-slate-900 p-6 shadow-2xl space-y-4 relative max-h-[85vh] flex flex-col"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="font-cinzel text-lg font-black text-purple-300 flex items-center gap-2">
            <Skull className="w-5 h-5 text-purple-400" />
            <span>{title} ({cards.length} lá bài)</span>
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-2">
          {cards.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              Chưa có lá bài nào trong Mộ bài này.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 justify-items-center">
              {cards.map((card, idx) => (
                <Card
                  key={`${card.id}-gy-${idx}`}
                  card={card}
                  size="sm"
                  onClick={() => {
                    onClose()
                    onInspectCard(card)
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
