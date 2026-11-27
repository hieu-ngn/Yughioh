// ============================================================================
// MÀN HÌNH CHỌN ĐỐI THỦ AI TRƯỚC TRẬN ĐẤU (src/pages/duel/BotSelect.tsx)
// Hiển thị danh sách 4 bài thủ huyền thoại, độ khó, phần thưởng Gems và nút Duel
// ============================================================================

import React from 'react'
import { AI_OPPONENTS, CARD_MAP } from '../../db'
import { GAME_CFG } from '../../cfg/gameCfg'
import { OpponentAIProfile } from '../../types/game'
import { Swords, Gem, Play } from 'lucide-react'

interface BotSelectProps {
  selectedOpponent: OpponentAIProfile
  onSelectOpponent: (opp: OpponentAIProfile) => void
  onStartDuel: (opp: OpponentAIProfile) => void
}

export const BotSelect: React.FC<BotSelectProps> = ({
  selectedOpponent,
  onSelectOpponent,
  onStartDuel
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 p-6 md:p-8 shadow-2xl">
        <div className="max-w-3xl space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <Swords className="w-3.5 h-3.5" /> Speed Duel Arena • Battle City Rules
          </span>
          <h2 className="font-cinzel text-3xl font-black text-white">
            Chọn Đối Thủ Huyền Thoại Để Khiêu Chiến
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Mỗi bài thủ bắt đầu với <span className="text-amber-300 font-bold">{GAME_CFG.START_LP} LP</span>, {GAME_CFG.MAX_FIELD_SLOTS} ô Quái thú và {GAME_CFG.MAX_FIELD_SLOTS} ô Phép/Bẫy.
            Quái thú Cấp 5-6 cần hiến tế 1 quái thú, Cấp 7+ cần hiến tế 2 quái thú. Đánh bại đối thủ để nhận <span className="text-amber-300 font-bold">Gems</span> mở gói bài!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
          {AI_OPPONENTS.map(opp => {
            const isSelected = selectedOpponent.id === opp.id
            const sigCard = CARD_MAP[opp.signatureCardId]
            return (
              <div
                key={opp.id}
                onClick={() => onSelectOpponent(opp)}
                className={`rounded-2xl border-2 p-5 cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'border-amber-400 bg-slate-900 shadow-2xl shadow-amber-500/25 -translate-y-1'
                    : 'border-slate-800 bg-slate-950/75 hover:border-slate-600'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{opp.avatarEmoji}</span>
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Độ khó: {opp.difficulty}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-cinzel text-lg font-black text-white leading-snug">{opp.name}</h3>
                    <p className="text-xs font-semibold text-amber-400">{opp.title}</p>
                  </div>

                  <p className="text-xs italic text-slate-400 bg-black/40 p-2.5 rounded-xl border border-white/5">
                    "{opp.quoteStart}"
                  </p>

                  {sigCard && (
                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950 border border-slate-800">
                      <img
                        src={sigCard.imageUrl}
                        alt={sigCard.name}
                        className="w-10 h-14 rounded object-cover border border-amber-400/50"
                      />
                      <div className="text-xs">
                        <div className="text-[10px] text-slate-400">Át Chủ Bài:</div>
                        <div className="font-bold text-amber-200">{sigCard.vietnameseName}</div>
                        <div className="text-[10px] text-amber-400 font-semibold">
                          ATK {sigCard.atk} / DEF {sigCard.def}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                    <Gem className="w-3.5 h-3.5" /> +{opp.rewardGems} Gems
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectOpponent(opp)
                      onStartDuel(opp)
                    }}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-xs flex items-center gap-1.5 hover:brightness-110 shadow-lg shadow-amber-500/20"
                  >
                    <Play className="w-3.5 h-3.5 fill-slate-950" />
                    <span>DUEL NGAY!</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
