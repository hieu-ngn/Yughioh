// ============================================================================
// GIAO DIỆN BÀN ĐẤU PIXEL YU-GI-OH! H5 (src/pages/duel/DuelBoard.tsx)
// Thảm đấu tươi sáng, viền Pixel rõ nét, nút bấm trực quan chuẩn game H5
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
import { Swords, Shield, Zap, Flame, ArrowRight, Eye, LogOut } from 'lucide-react'

interface DuelBoardProps {
  playerLP: number
  aiLP: number
  turnNumber: number
  turnOwner: 'PLAYER' | 'AI'
  phase: DuelPhase
  selectedOpponent: OpponentAIProfile
  hasNormalSummoned: boolean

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

  selectedHandIndex: number | null
  selectedAttackerSlot: number | null
  onSelectHandIndex: (idx: number | null) => void
  onSelectAttackerSlot: (slot: number | null) => void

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
      {/* Thanh Trạng Thái Máu (LP) Pixel H5 Tươi Sáng */}
      <div className="pixel-box bg-gradient-to-r from-emerald-200 via-yellow-100 to-rose-200 p-4 flex flex-wrap items-center justify-between gap-4">
        {/* Máu Người Chơi */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg border-2 border-slate-900 bg-amber-400 flex items-center justify-center font-pixel text-slate-950 text-sm shadow-sm">
            👑
          </div>
          <div>
            <div className="text-xs font-black text-slate-800 uppercase">BẠN (YUGI H5)</div>
            <div className="text-xl font-black text-emerald-800 tracking-tight">
              LP: {playerLP}
            </div>
            <div className="w-36 h-3 rounded border-2 border-slate-900 bg-white overflow-hidden mt-0.5">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all duration-500"
                style={{ width: `${Math.min(100, (playerLP / GAME_CFG.START_LP) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Chỉ báo Lượt & Giai đoạn (Phase) */}
        <div className="flex flex-col items-center gap-1.5">
          <span className="px-3 py-1 rounded bg-slate-900 text-yellow-300 font-pixel text-[10px]">
            TURN {turnNumber} • {turnOwner === 'PLAYER' ? 'LƯỢT CỦA BẠN' : `LƯỢT CỦA ${selectedOpponent.name}`}
          </span>

          <div className="flex items-center gap-1.5 text-[11px] font-black">
            <span className={`px-2.5 py-1 rounded border-2 border-slate-900 ${phase === 'MAIN1' ? 'bg-amber-400 text-slate-950 shadow-[2px_2px_0px_#0f172a]' : 'bg-white text-slate-500'}`}>
              1. MAIN PHASE
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-900" />
            <span className={`px-2.5 py-1 rounded border-2 border-slate-900 ${phase === 'BATTLE' ? 'bg-rose-500 text-white shadow-[2px_2px_0px_#0f172a]' : 'bg-white text-slate-500'}`}>
              2. BATTLE PHASE
            </span>
          </div>
        </div>

        {/* Máu Đối Thủ AI */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs font-black text-rose-900">{selectedOpponent.name}</div>
            <div className="text-xl font-black text-rose-700 tracking-tight">
              LP: {aiLP}
            </div>
            <div className="w-36 h-3 rounded border-2 border-slate-900 bg-white overflow-hidden mt-0.5 ml-auto">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-orange-400 transition-all duration-500"
                style={{ width: `${Math.min(100, (aiLP / GAME_CFG.START_LP) * 100)}%` }}
              />
            </div>
          </div>
          <div className="w-12 h-12 rounded-lg bg-rose-300 border-2 border-slate-900 flex items-center justify-center text-2xl shadow-sm">
            {selectedOpponent.avatarEmoji}
          </div>
        </div>
      </div>

      {/* BÀN ĐẤU PIXEL ART SÁNG RÕ (THẢM ĐẤU VÀNG CÁT & XANH NGỌC) */}
      <div className="pixel-box bg-gradient-to-b from-rose-100 via-amber-100 to-sky-100 p-5 space-y-5 relative">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-800 px-2">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-white border-2 border-slate-900">
              🎴 Tay đối thủ: <strong className="text-rose-700">{aiHandCount}</strong>
            </span>
            <span className="px-2.5 py-1 rounded bg-white border-2 border-slate-900">
              📚 Bộ bài: <strong className="text-slate-950">{aiDeckCount}</strong>
            </span>
            <button
              onClick={onOpenAiGY}
              className="px-2.5 py-1 rounded bg-purple-200 border-2 border-slate-900 hover:bg-purple-300 text-slate-950 font-black transition"
            >
              🪦 Xem Mộ Địch: {aiGYCount}
            </button>
          </div>
          <button
            onClick={onExitDuel}
            className="px-3 py-1 rounded bg-white hover:bg-rose-200 border-2 border-slate-900 text-xs font-black text-slate-900 flex items-center gap-1"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Rời Bàn Đấu</span>
          </button>
        </div>

        {/* Hàng Phép & Bẫy của Đối thủ AI */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          {aiBackrow.map((slot, idx) => (
            <div
              key={`aiback-${idx}`}
              className="h-36 rounded-xl border-2 border-dashed border-rose-800/50 bg-rose-200/50 flex flex-col items-center justify-center p-2 relative"
            >
              <span className="absolute top-1 left-2 text-[9px] font-black text-rose-900/70 uppercase">
                Phép / Bẫy Địch #{idx + 1}
              </span>
              {slot ? (
                <Card
                  card={slot.card}
                  size="xs"
                  faceDown={slot.faceDown}
                  badgeText="BÀI ÚP"
                />
              ) : (
                <span className="text-[10px] font-bold text-rose-900/40">Ô Trống</span>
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
                className={`h-44 rounded-xl border-[3px] flex flex-col items-center justify-center p-2 relative transition-all ${
                  isTargetable
                    ? 'border-rose-600 bg-rose-300/80 cursor-pointer ring-4 ring-yellow-400 animate-pulse'
                    : 'border-slate-900/40 bg-amber-200/60'
                }`}
              >
                <span className="absolute top-1 left-2 text-[9px] font-black text-amber-950/70 uppercase">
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
                      badgeText={isTargetable ? '🎯 ĐÁNH MỤC TIÊU!' : `${mon.position} ${mon.position === 'ATK' ? mon.currentAtk : mon.currentDef}`}
                    />
                  </div>
                ) : (
                  <span className="text-[10px] font-bold text-amber-900/40">Ô Trống</span>
                )}
              </div>
            )
          })}
        </div>

        {/* Dải Phân Cách Giữa Sân + Nút Chuyển Phase / Tấn Công Trực Diện */}
        <div className="py-2.5 px-4 rounded-xl bg-white/90 border-2 border-slate-900 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
            {phase === 'MAIN1' && turnOwner === 'PLAYER' && (
              <span>
                💡 <strong>Main Phase:</strong> Chọn lá bài trên tay bên dưới để Triệu hồi Quái thú / Dùng Phép / Úp Bẫy!
              </span>
            )}
            {phase === 'BATTLE' && turnOwner === 'PLAYER' && (
              <span className="text-rose-700 font-black">
                ⚔️ <strong>Battle Phase:</strong> Bấm vào quái thú thế Công của bạn, rồi bấm vào mục tiêu địch để chém!
              </span>
            )}
            {turnOwner === 'AI' && (
              <span className="text-amber-800 font-black animate-pulse">
                ⏳ {selectedOpponent.name} đang ra bài...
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
                  className="px-4 py-2 rounded bg-rose-500 hover:bg-rose-400 text-white font-black text-xs pixel-btn flex items-center gap-1.5 animate-bounce"
                >
                  <Swords className="w-4 h-4" />
                  <span>TẤN CÔNG TRỰC DIỆN!</span>
                </button>
              )}

            {turnOwner === 'PLAYER' && phase === 'MAIN1' && (
              <button
                onClick={onEnterBattlePhase}
                className="px-4 py-2 rounded bg-rose-500 hover:bg-rose-400 text-white font-black text-xs pixel-btn flex items-center gap-1.5"
              >
                <Swords className="w-4 h-4" />
                <span>Vào Battle Phase</span>
              </button>
            )}

            {turnOwner === 'PLAYER' && (
              <button
                onClick={onEndTurn}
                className="px-4 py-2 rounded bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1.5"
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
                className={`h-48 rounded-xl border-[3px] flex flex-col items-center justify-center p-2 relative transition-all ${
                  isSelectedAttacker
                    ? 'border-slate-950 bg-yellow-300 ring-4 ring-rose-500'
                    : canAttack
                    ? 'border-rose-600 bg-amber-200 hover:bg-yellow-200'
                    : 'border-slate-900/40 bg-sky-200/70'
                }`}
              >
                <span className="absolute top-1 left-2 text-[9px] font-black text-slate-800/70 uppercase">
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
                        className="text-[10px] font-black px-2 py-0.5 rounded bg-white hover:bg-yellow-200 text-slate-950 border-2 border-slate-900"
                      >
                        Đổi Công/Thủ
                      </button>
                    )}
                  </div>
                ) : (
                  <span className="text-[10px] font-bold text-slate-700/40">Ô Trống</span>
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
              className="h-36 rounded-xl border-2 border-dashed border-emerald-800/50 bg-emerald-200/60 flex flex-col items-center justify-center p-2 relative cursor-pointer hover:bg-emerald-200 transition"
            >
              <span className="absolute top-1 left-2 text-[9px] font-black text-emerald-950/70 uppercase">
                Phép / Bẫy Bạn #{idx + 1}
              </span>
              {slot ? (
                <Card
                  card={slot.card}
                  size="xs"
                  badgeText={slot.card.category === 'TRAP' ? '🪤 BẪY ÚP SẴN' : '⚡ NHẤN KÍCH HOẠT'}
                />
              ) : (
                <span className="text-[10px] font-bold text-emerald-900/40">Ô Trống</span>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-800 px-2 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-white border-2 border-slate-900">
              🎴 Bài trên tay: <strong className="text-amber-700">{playerHand.length}</strong>
            </span>
            <span className="px-2.5 py-1 rounded bg-white border-2 border-slate-900">
              📚 Bộ bài còn: <strong className="text-slate-950">{playerDeckCount}</strong>
            </span>
            <button
              onClick={onOpenPlayerGY}
              className="px-2.5 py-1 rounded bg-purple-200 border-2 border-slate-900 hover:bg-purple-300 text-slate-950 font-black transition"
            >
              🪦 Xem Mộ Bạn: {playerGYCount}
            </button>
          </div>
          <span className="px-3 py-1 rounded bg-yellow-300 border-2 border-slate-900 text-[11px] font-black text-slate-950">
            {hasNormalSummoned ? '✓ Đã Triệu hồi thường lượt này' : '★ Còn 1 lượt Triệu hồi thường'}
          </span>
        </div>
      </div>

      {/* KHU VỰC BÀI TRÊN TAY CỦA BẠN & THANH NÚT HÀNH ĐỘNG PIXEL */}
      <div className="pixel-box bg-amber-100 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-black text-slate-950">
            🎴 Bài Trên Tay Của Bạn ({playerHand.length} lá)
          </h3>

          {selectedHandCard && turnOwner === 'PLAYER' && phase === 'MAIN1' && (
            <div className="flex flex-wrap items-center gap-2 bg-white px-3 py-2 rounded-lg border-2 border-slate-900 shadow-sm">
              <span className="text-xs font-black text-slate-950 mr-1">
                [{selectedHandCard.vietnameseName}]:
              </span>

              {selectedHandCard.category === 'MONSTER' && (
                <>
                  <button
                    onClick={() => onSummonMonster(selectedHandIndex!, 'ATK')}
                    className="px-3 py-1.5 rounded bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1"
                  >
                    <Swords className="w-3.5 h-3.5" />
                    <span>Triệu Hồi Công (ATK {selectedHandCard.atk})</span>
                  </button>
                  <button
                    onClick={() => onSummonMonster(selectedHandIndex!, 'DEF')}
                    className="px-3 py-1.5 rounded bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1"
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
                    className="px-3 py-1.5 rounded bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Kích Hoạt Phép Ngay</span>
                  </button>
                  <button
                    onClick={() => onSetSpellTrapFromHand(selectedHandIndex!)}
                    className="px-3 py-1.5 rounded bg-slate-200 hover:bg-slate-300 text-slate-950 font-black text-xs pixel-btn"
                  >
                    Úp Xuống Sân
                  </button>
                </>
              )}

              {selectedHandCard.category === 'TRAP' && (
                <button
                  onClick={() => onSetSpellTrapFromHand(selectedHandIndex!)}
                  className="px-3 py-1.5 rounded bg-rose-400 hover:bg-rose-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Úp Bẫy Phản Đòn</span>
                </button>
              )}

              <button
                onClick={() => onInspectCard(selectedHandCard)}
                className="px-2.5 py-1.5 rounded bg-amber-100 hover:bg-amber-200 border-2 border-slate-900 text-slate-950 font-black text-xs flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Chi Tiết</span>
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2 min-h-[200px]">
          {playerHand.length === 0 ? (
            <p className="text-xs font-bold text-slate-600">Bạn đã đánh hết bài trên tay.</p>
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
