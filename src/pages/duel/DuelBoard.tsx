// ============================================================================
// GIAO DIỆN BÀN ĐẤU CHÍNH - DUEL BOARD (src/pages/duel/DuelBoard.tsx)
// Hiển thị thanh Máu (LP), Sân Địch, Sân Bạn, các nút chuyển Phase và Bài Trên Tay
// ============================================================================

import React from 'react'
import { GAME_CFG } from '../../cfg/gameCfg'
import {
  YugiohCard,
  FieldMonster,
  FieldSpellTrap,
  DuelPhase,
  OpponentAIProfile
} from '../../types/game'
import { Card } from '../../ui/Card'
import { Swords, Shield, Zap, Flame, ArrowRight, Eye } from 'lucide-react'

interface DuelBoardProps {
  playerLP: number
  aiLP: number
  turnNumber: number
  turnOwner: 'PLAYER' | 'AI'
  phase: DuelPhase
  selectedOpponent: OpponentAIProfile
  hasNormalSummoned: boolean

  // Các vùng bài
  playerDeckCount: number
  playerHand: YugiohCard[]
  playerMonsters: (FieldMonster | null)[]
  playerBackrow: (FieldSpellTrap | null)[]
  playerGYCount: number

  aiDeckCount: number
  aiHandCount: number
  aiMonsters: (FieldMonster | null)[]
  aiBackrow: (FieldSpellTrap | null)[]
  aiGYCount: number

  // Trạng thái chọn bài
  selectedHandIndex: number | null
  selectedAttackerSlot: number | null
  onSelectHandIndex: (idx: number | null) => void
  onSelectAttackerSlot: (slot: number | null) => void

  // Sự kiện hành động của người chơi
  onSummonMonster: (handIdx: number, pos: 'ATK' | 'DEF') => void
  onActivateSpellFromHand: (handIdx: number) => void
  onSetSpellTrapFromHand: (handIdx: number) => void
  onActivateSetBackrow: (slotIdx: number) => void
  onToggleMonsterPosition: (slotIdx: number) => void
  onAttackTarget: (attackerSlot: number, targetSlot: number | 'DIRECT') => void
  onEnterBattlePhase: () => void
  onEndTurn: () => void
  onExitDuel: () => void
  onInspectCard: (card: YugiohCard) => void
  onBannerAlert: (msg: string) => void
  onOpenPlayerGY: () => void
  onOpenAiGY: () => void
}

export const DuelBoard: React.FC<DuelBoardProps> = ({
  playerLP,
  aiLP,
  turnNumber,
  turnOwner,
  phase,
  selectedOpponent,
  hasNormalSummoned,
  playerDeckCount,
  playerHand,
  playerMonsters,
  playerBackrow,
  playerGYCount,
  aiDeckCount,
  aiHandCount,
  aiMonsters,
  aiBackrow,
  aiGYCount,
  selectedHandIndex,
  selectedAttackerSlot,
  onSelectHandIndex,
  onSelectAttackerSlot,
  onSummonMonster,
  onActivateSpellFromHand,
  onSetSpellTrapFromHand,
  onActivateSetBackrow,
  onToggleMonsterPosition,
  onAttackTarget,
  onEnterBattlePhase,
  onEndTurn,
  onExitDuel,
  onInspectCard,
  onBannerAlert,
  onOpenPlayerGY,
  onOpenAiGY
}) => {
  const selectedHandCard = selectedHandIndex !== null ? playerHand[selectedHandIndex] : null
  const enemyHasMonsters = aiMonsters.some(m => m !== null)

  return (
    <div className="space-y-4">
      {/* Thanh Trạng Thái Máu (LP) & Lượt Đấu */}
      <div className="rounded-2xl border border-amber-500/30 bg-slate-900/95 p-4 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        {/* Máu Người Chơi */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center font-cinzel font-black text-slate-950 text-lg shadow">
            P1
          </div>
          <div>
            <div className="text-xs font-bold text-slate-300">BẠN (Bài Thủ)</div>
            <div className="text-xl font-black text-emerald-400 tracking-tight">
              LP: {playerLP}
            </div>
            <div className="w-32 h-2 rounded-full bg-slate-800 overflow-hidden mt-0.5">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-500"
                style={{ width: `${Math.min(100, (playerLP / GAME_CFG.START_LP) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Chỉ báo Lượt & Giai đoạn (Phase) */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-cinzel font-bold text-xs">
              LƯỢT {turnNumber} • {turnOwner === 'PLAYER' ? 'LƯỢT CỦA BẠN' : `LƯỢT CỦA ${selectedOpponent.name}`}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-bold">
            <span className={`px-2.5 py-1 rounded-lg border ${phase === 'MAIN1' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
              1. MAIN PHASE
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
            <span className={`px-2.5 py-1 rounded-lg border ${phase === 'BATTLE' ? 'bg-rose-600 text-white border-rose-400' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
              2. BATTLE PHASE
            </span>
          </div>
        </div>

        {/* Máu Đối Thủ AI */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs font-bold text-amber-300">{selectedOpponent.name}</div>
            <div className="text-xl font-black text-rose-400 tracking-tight">
              LP: {aiLP}
            </div>
            <div className="w-32 h-2 rounded-full bg-slate-800 overflow-hidden mt-0.5 ml-auto">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-orange-400 transition-all duration-500"
                style={{ width: `${Math.min(100, (aiLP / GAME_CFG.START_LP) * 100)}%` }}
              />
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-slate-800 border border-amber-500/40 flex items-center justify-center text-2xl">
            {selectedOpponent.avatarEmoji}
          </div>
        </div>
      </div>

      {/* BÀN ĐẤU (3 Ô PHÉP/BẪY + 3 Ô QUÁI THÚ CỦA ĐỊCH VÀ BẠN) */}
      <div className="rounded-3xl border-2 border-indigo-500/30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-950/50 via-slate-950 to-slate-950 p-5 space-y-5 shadow-2xl relative">
        <div className="flex items-center justify-between text-xs text-slate-400 px-2">
          <div className="flex items-center gap-3">
            <span>🎴 Bài trên tay đối thủ: <strong className="text-amber-300">{aiHandCount}</strong></span>
            <span>📚 Bộ bài: <strong className="text-slate-200">{aiDeckCount}</strong></span>
            <button
              onClick={onOpenAiGY}
              className="px-2 py-0.5 rounded-lg bg-purple-950/60 border border-purple-500/40 hover:border-purple-400 text-purple-300 transition"
            >
              🪦 Xem Mộ Địch: <strong>{aiGYCount}</strong>
            </button>
          </div>
          <button
            onClick={onExitDuel}
            className="text-xs text-slate-400 hover:text-amber-300 underline"
          >
            Thoát trận đấu
          </button>
        </div>

        {/* Hàng Phép & Bẫy của Đối thủ AI */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          {aiBackrow.map((slot, idx) => (
            <div
              key={`aiback-${idx}`}
              className="h-36 rounded-2xl border border-dashed border-rose-500/30 bg-rose-950/10 flex flex-col items-center justify-center p-2 relative"
            >
              <span className="absolute top-1.5 left-2 text-[9px] font-bold text-rose-400/50 uppercase">
                Phép / Bẫy Địch #{idx + 1}
              </span>
              {slot ? (
                <Card
                  card={slot.card}
                  size="xs"
                  faceDown={slot.faceDown}
                  badgeText="ĐANG ÚP"
                />
              ) : (
                <span className="text-[10px] text-slate-600">Trống</span>
              )}
            </div>
          ))}
        </div>

        {/* Hàng Quái Thú của Đối thủ AI */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          {aiMonsters.map((mon, idx) => {
            const isTargetable =
              turnOwner === 'PLAYER' && phase === 'BATTLE' && selectedAttackerSlot !== null && mon !== null
            return (
              <div
                key={`aimon-${idx}`}
                onClick={() => {
                  if (isTargetable && selectedAttackerSlot !== null) {
                    onAttackTarget(selectedAttackerSlot, idx)
                  } else if (mon) {
                    onInspectCard(mon.card)
                  }
                }}
                className={`h-44 rounded-2xl border-2 flex flex-col items-center justify-center p-2 relative transition-all ${
                  isTargetable
                    ? 'border-rose-500 bg-rose-500/20 cursor-pointer ring-2 ring-rose-400 animate-pulse'
                    : 'border-amber-500/25 bg-amber-950/10'
                }`}
              >
                <span className="absolute top-1.5 left-2 text-[9px] font-bold text-amber-400/50 uppercase">
                  Quái Thú Địch #{idx + 1}
                </span>
                {mon ? (
                  <div className="flex flex-col items-center">
                    <Card
                      card={mon.card}
                      size="xs"
                      defenseMode={mon.position === 'DEF'}
                      customAtk={mon.currentAtk}
                      customDef={mon.currentDef}
                      badgeText={isTargetable ? '🎯 NHẤN ĐỂ ĐÁNH!' : `${mon.position} ${mon.position === 'ATK' ? mon.currentAtk : mon.currentDef}`}
                    />
                  </div>
                ) : (
                  <span className="text-[10px] text-slate-600">Trống</span>
                )}
              </div>
            )
          })}
        </div>

        {/* Dải Phân Cách Giữa Sân + Nút Chuyển Phase / Tấn Công Trực Diện */}
        <div className="py-2 border-y border-amber-500/20 flex flex-wrap items-center justify-between gap-3 px-3">
          <div className="text-xs text-slate-300 flex items-center gap-2">
            {phase === 'MAIN1' && turnOwner === 'PLAYER' && (
              <span>
                💡 <strong>Main Phase:</strong> Chọn bài dưới tay để Triệu hồi / Kích hoạt Phép / Úp Bẫy.
              </span>
            )}
            {phase === 'BATTLE' && turnOwner === 'PLAYER' && (
              <span className="text-rose-300 font-semibold">
                ⚔️ <strong>Battle Phase:</strong> Chọn quái thú thế Công của bạn, sau đó chọn mục tiêu của đối thủ!
              </span>
            )}
            {turnOwner === 'AI' && (
              <span className="text-amber-300 animate-pulse">
                ⏳ {selectedOpponent.name} đang suy tính nước đi...
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {turnOwner === 'PLAYER' &&
              phase === 'BATTLE' &&
              selectedAttackerSlot !== null &&
              !enemyHasMonsters && (
                <button
                  onClick={() => onAttackTarget(selectedAttackerSlot, 'DIRECT')}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-white font-black text-xs flex items-center gap-1.5 shadow-lg shadow-rose-600/40 animate-bounce"
                >
                  <Swords className="w-4 h-4" />
                  <span>TẤN CÔNG TRỰC DIỆN!</span>
                </button>
              )}

            {turnOwner === 'PLAYER' && phase === 'MAIN1' && (
              <button
                onClick={onEnterBattlePhase}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs flex items-center gap-1.5 shadow-lg shadow-rose-600/30 transition"
              >
                <Swords className="w-4 h-4" />
                <span>Vào Battle Phase</span>
              </button>
            )}

            {turnOwner === 'PLAYER' && (
              <button
                onClick={onEndTurn}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 transition"
              >
                <ArrowRight className="w-4 h-4" />
                <span>Kết Thúc Lượt</span>
              </button>
            )}
          </div>
        </div>

        {/* Hàng Quái Thú của Bạn */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          {playerMonsters.map((mon, idx) => {
            const isSelectedAttacker = selectedAttackerSlot === idx
            const canAttack =
              turnOwner === 'PLAYER' &&
              phase === 'BATTLE' &&
              mon !== null &&
              mon.position === 'ATK' &&
              !mon.hasAttackedThisTurn

            return (
              <div
                key={`pmon-${idx}`}
                onClick={() => {
                  if (!mon) return
                  if (turnOwner === 'PLAYER' && phase === 'BATTLE') {
                    if (mon.position !== 'ATK') {
                      onBannerAlert('⚠️ Quái thú đang ở thế Phòng Thủ (DEF) không thể tấn công!')
                      return
                    }
                    if (mon.hasAttackedThisTurn) {
                      onBannerAlert('⚠️ Quái thú này đã tấn công trong lượt này rồi!')
                      return
                    }
                    onSelectAttackerSlot(isSelectedAttacker ? null : idx)
                  } else {
                    onInspectCard(mon.card)
                  }
                }}
                className={`h-48 rounded-2xl border-2 flex flex-col items-center justify-center p-2 relative transition-all ${
                  isSelectedAttacker
                    ? 'border-amber-400 bg-amber-500/20 ring-2 ring-amber-300'
                    : canAttack
                    ? 'border-rose-400/80 bg-rose-950/20 hover:border-rose-300'
                    : 'border-amber-500/30 bg-amber-950/15'
                }`}
              >
                <span className="absolute top-1.5 left-2 text-[9px] font-bold text-amber-400/60 uppercase">
                  Quái Thú Bạn #{idx + 1}
                </span>
                {mon ? (
                  <div className="flex flex-col items-center gap-1.5">
                    <Card
                      card={mon.card}
                      size="xs"
                      defenseMode={mon.position === 'DEF'}
                      customAtk={mon.currentAtk}
                      customDef={mon.currentDef}
                      badgeText={
                        isSelectedAttacker
                          ? '⚔️ CHỌN MỤC TIÊU!'
                          : canAttack
                          ? '⚔️ SẴN SÀNG ĐÁNH'
                          : `${mon.position} ${mon.position === 'ATK' ? mon.currentAtk : mon.currentDef}`
                      }
                    />
                    {turnOwner === 'PLAYER' && phase === 'MAIN1' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onToggleMonsterPosition(idx)
                        }}
                        className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30"
                      >
                        Đổi Công/Thủ
                      </button>
                    )}
                  </div>
                ) : (
                  <span className="text-[10px] text-slate-600">Trống</span>
                )}
              </div>
            )
          })}
        </div>

        {/* Hàng Phép & Bẫy của Bạn */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          {playerBackrow.map((slot, idx) => (
            <div
              key={`pback-${idx}`}
              onClick={() => {
                if (slot) onActivateSetBackrow(idx)
              }}
              className="h-36 rounded-2xl border border-dashed border-emerald-500/30 bg-emerald-950/10 flex flex-col items-center justify-center p-2 relative cursor-pointer hover:border-emerald-400/60 transition"
            >
              <span className="absolute top-1.5 left-2 text-[9px] font-bold text-emerald-400/60 uppercase">
                Phép / Bẫy Bạn #{idx + 1}
              </span>
              {slot ? (
                <Card
                  card={slot.card}
                  size="xs"
                  badgeText={slot.card.category === 'TRAP' ? '🪤 BẪY ÚP SẴN' : '⚡ NHẤN KÍCH HOẠT'}
                />
              ) : (
                <span className="text-[10px] text-slate-600">Trống</span>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 px-2 pt-1">
          <div className="flex items-center gap-4">
            <span>🎴 Bài trên tay: <strong className="text-amber-300">{playerHand.length}</strong></span>
            <span>📚 Bộ bài còn: <strong className="text-slate-200">{playerDeckCount}</strong></span>
            <button
              onClick={onOpenPlayerGY}
              className="px-2 py-0.5 rounded-lg bg-purple-950/60 border border-purple-500/40 hover:border-purple-400 text-purple-300 transition"
            >
              🪦 Xem Mộ Bạn: <strong>{playerGYCount}</strong>
            </button>
          </div>
          <span className="text-[11px] text-amber-300">
            {hasNormalSummoned ? '✓ Đã Triệu hồi thường lượt này' : '★ Còn 1 lượt Triệu hồi thường'}
          </span>
        </div>
      </div>

      {/* KHU VỰC BÀI TRÊN TAY CỦA BẠN & THANH NÚT HÀNH ĐỘNG */}
      <div className="rounded-3xl border border-amber-500/30 bg-slate-900/90 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-cinzel text-base font-black text-amber-300">
            Bài Trên Tay Của Bạn ({playerHand.length} lá)
          </h3>

          {selectedHandCard && turnOwner === 'PLAYER' && phase === 'MAIN1' && (
            <div className="flex flex-wrap items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl border border-amber-400/50">
              <span className="text-xs font-bold text-amber-200 mr-1">
                [{selectedHandCard.vietnameseName}]:
              </span>

              {selectedHandCard.category === 'MONSTER' && (
                <>
                  <button
                    onClick={() => onSummonMonster(selectedHandIndex!, 'ATK')}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1"
                  >
                    <Swords className="w-3.5 h-3.5" />
                    <span>Triệu Hồi Công (ATK {selectedHandCard.atk})</span>
                  </button>
                  <button
                    onClick={() => onSummonMonster(selectedHandIndex!, 'DEF')}
                    className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-1"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Đặt Thủ (DEF {selectedHandCard.def})</span>
                  </button>
                </>
              )}

              {selectedHandCard.category === 'SPELL' && (
                <>
                  <button
                    onClick={() => onActivateSpellFromHand(selectedHandIndex!)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Kích Hoạt Phép Ngay</span>
                  </button>
                  <button
                    onClick={() => onSetSpellTrapFromHand(selectedHandIndex!)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                  >
                    Úp Xuống Sân
                  </button>
                </>
              )}

              {selectedHandCard.category === 'TRAP' && (
                <button
                  onClick={() => onSetSpellTrapFromHand(selectedHandIndex!)}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-black text-xs flex items-center gap-1"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Úp Bẫy Phản Đòn</span>
                </button>
              )}

              <button
                onClick={() => onInspectCard(selectedHandCard)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-700 text-slate-300 hover:text-white text-xs flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Chi Tiết</span>
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2 min-h-[200px]">
          {playerHand.length === 0 ? (
            <p className="text-xs text-slate-500">Bạn đã đánh hết bài trên tay.</p>
          ) : (
            playerHand.map((card, idx) => (
              <div key={`${card.id}-hand-${idx}`} className="flex flex-col items-center gap-1.5">
                <Card
                  card={card}
                  size="sm"
                  selected={selectedHandIndex === idx}
                  onClick={() => onSelectHandIndex(selectedHandIndex === idx ? null : idx)}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
