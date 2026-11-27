// ============================================================================
// NHẬT KÝ TRẬN ĐẤU & MẸO CHIẾN THUẬT (src/pages/duel/DuelLog.tsx)
// Cột bên phải hiển thị chi tiết từng hành động trong trận đấu theo thời gian thực
// ============================================================================

import React from 'react'
import { DuelLogEntry } from '../../types/game'
import { ScrollText, Sparkles } from 'lucide-react'

interface DuelLogProps {
  logs: DuelLogEntry[]
  turnNumber: number
  opponentName: string
}

export const DuelLog: React.FC<DuelLogProps> = ({ logs, turnNumber, opponentName }) => {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 space-y-3 sticky top-20">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <h3 className="font-cinzel text-sm font-black text-amber-300 flex items-center gap-1.5">
          <ScrollText className="w-4 h-4 text-amber-400" />
          Nhật Ký Trận Đấu (Duel Log)
        </h3>
        <span className="text-[10px] text-slate-400">Lượt {turnNumber}</span>
      </div>

      <div className="h-[460px] overflow-y-auto space-y-2 pr-1 text-xs">
        {logs.map(entry => {
          const badgeColor =
            entry.actor === 'PLAYER'
              ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
              : entry.actor === 'AI'
              ? 'border-rose-500/40 bg-rose-950/40 text-rose-200'
              : 'border-amber-500/40 bg-amber-950/40 text-amber-200'

          return (
            <div
              key={entry.id}
              className={`p-2.5 rounded-xl border ${badgeColor} leading-relaxed text-[11px]`}
            >
              <div className="flex items-center justify-between text-[9px] opacity-75 mb-0.5 font-bold">
                <span>
                  {entry.actor === 'PLAYER' ? 'BẠN' : entry.actor === 'AI' ? opponentName : 'HỆ THỐNG'}
                </span>
                <span>Turn {entry.turn}</span>
              </div>
              <div>{entry.text}</div>
            </div>
          )
        })}
      </div>

      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
        <div className="font-bold text-amber-300 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> Mẹo Chiến Thuật:
        </div>
        <p>• Quái thú Lv.1-4 triệu hồi ngay. Lv.5-6 tự động hiến tế 1 quái thú yếu nhất trên sân, Lv.7+ hiến tế 2.</p>
        <p>• Bài Bẫy (Mirror Force, Magic Cylinder, Sakuretsu) khi úp xuống sân sẽ tự động kích hoạt khi đối thủ tấn công!</p>
      </div>
    </div>
  )
}
