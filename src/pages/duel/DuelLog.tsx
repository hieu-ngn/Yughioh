// ============================================================================
// NHẬT KÝ TRẬN ĐẤU & MẸO CHIẾN THUẬT PIXEL H5 (src/pages/duel/DuelLog.tsx)
// Tông màu sáng rõ, chữ sắc nét dễ đọc theo chuẩn RPG cổ điển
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
    <div className="pixel-box bg-amber-50 p-4 space-y-3 sticky top-20">
      <div className="flex items-center justify-between pb-2 border-b-2 border-slate-900">
        <h3 className="text-sm font-black text-slate-950 flex items-center gap-1.5">
          <ScrollText className="w-4 h-4 text-rose-600" />
          Nhật Ký Trận Đấu (Duel Log)
        </h3>
        <span className="text-[10px] font-black px-2 py-0.5 rounded bg-slate-900 text-yellow-300">
          Lượt {turnNumber}
        </span>
      </div>

      <div className="h-[440px] overflow-y-auto space-y-2 pr-1 text-xs">
        {logs.map(entry => {
          const badgeColor =
            entry.actor === 'PLAYER'
              ? 'border-emerald-800 bg-emerald-100 text-slate-950'
              : entry.actor === 'AI'
              ? 'border-rose-800 bg-rose-100 text-slate-950'
              : 'border-amber-800 bg-yellow-200 text-slate-950'

          return (
            <div
              key={entry.id}
              className={`p-2.5 rounded border-2 ${badgeColor} leading-relaxed text-[11px] font-semibold shadow-sm`}
            >
              <div className="flex items-center justify-between text-[9px] font-black uppercase mb-0.5">
                <span>
                  {entry.actor === 'PLAYER' ? '🟢 BẠN' : entry.actor === 'AI' ? `🔴 ${opponentName}` : '⭐ HỆ THỐNG'}
                </span>
                <span>Turn {entry.turn}</span>
              </div>
              <div>{entry.text}</div>
            </div>
          )
        })}
      </div>

      <div className="p-3 rounded bg-sky-100 border-2 border-slate-900 text-[11px] text-slate-900 font-semibold space-y-1">
        <div className="font-black text-rose-700 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> Mẹo Yu-Gi-Oh! H5:
        </div>
        <p>• Quái thú Lv.1-4 triệu hồi ngay. Lv.5-6 tự động hiến tế 1 quái thú yếu nhất trên sân, Lv.7+ hiến tế 2.</p>
        <p>• Bài Bẫy (Mirror Force, Magic Cylinder, Sakuretsu) khi úp xuống sân sẽ tự động kích hoạt khi đối thủ tấn công!</p>
      </div>
    </div>
  )
}
