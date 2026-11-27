// ============================================================================
// SÂN ĐẤU NGANG 2.5D HOLOGRAM THEO ĐÚNG ẢNH MẪU (src/pages/duel/DuelBoard.tsx)
// - 2 Bài thủ Mini đứng ở 2 bên Trái & Phải (8000 LP)
// - Mỗi bên có 2 hàng dọc (Hàng Bài Úp Phép/Bẫy + Hàng Quái Thú 2.5D) & Góc Mộ Bài
// - Quái thú triệu hồi có tấm thẻ bài nằm nghiêng dưới chân & hình 2D đứng nổi lên trên
// - Thẻ bài trên tay đặt ở cạnh dưới cùng + Bảng nút Pixel (YOUR TURN / FIGHT / END) bên phải
// ============================================================================

import React from 'react'
import { GAME_CFG } from '../../cfg/gameCfg'
import { DUEL_FIELDS } from '../../db/fields'
import { FusionRecipe } from '../../db/fusions'
import {
  YugiohCard,
  FieldMonster,
  FieldSpellTrap,
  DuelPhase,
  OpponentAIProfile,
  DuelFieldId
} from '../../types/game'
import { Card } from '../../ui/Card'
import { MonsterUnit25D, BackrowPad25D } from './FieldUnit25D'
import {
  Swords,
  Shield,
  Zap,
  Flame,
  Eye,
  LogOut,
  Skull,
  Sparkles,
  Globe
} from 'lucide-react'

interface DuelBoardProps {
  playerLP: number
  aiLP: number
  turnNumber: number
  turnOwner: 'PLAYER' | 'AI'
  phase: DuelPhase
  fieldId: DuelFieldId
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

  availableFusions: FusionRecipe[]
  onPerformFusion: (recipe: FusionRecipe) => void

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
  fieldId,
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
  availableFusions,
  onPerformFusion,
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
  const fieldCfg = DUEL_FIELDS[fieldId] || DUEL_FIELDS.MEADOW

  return (
    <div className="space-y-3">
      {/* KHUNG SÂN ĐẤU NGANG 2.5D PIXEL ART (SIDE-VIEW BATTLEFIELD) */}
      <div className={`pixel-box relative overflow-hidden bg-gradient-to-b ${fieldCfg.skyGradient}`}>
        {/* 1. THANH HUD TRÊN CÙNG: BÀI THỦ TRÁI (BẠN 8000 LP) vs BÀI THỦ PHẢI (ĐỊCH 8000 LP) */}
        <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-950/85 border-b-[3px] border-slate-950 text-white">
          {/* HUD Máu Bạn (Góc Trên Trái) */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg border-2 border-yellow-400 bg-gradient-to-br from-amber-500 to-rose-600 flex items-center justify-center text-2xl shadow">
              👑
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[10px] text-yellow-300">YUGI (BẠN)</span>
                <span className="text-xs font-black text-emerald-400">
                  {playerLP} / {GAME_CFG.START_LP} LP
                </span>
              </div>
              <div className="w-40 h-3 rounded bg-slate-800 border border-white/40 overflow-hidden mt-1">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 via-lime-400 to-yellow-300 transition-all duration-500"
                  style={{ width: `${Math.min(100, (playerLP / GAME_CFG.START_LP) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Thông tin Sân Đấu Môi Trường & Lượt Đấu ở Giữa */}
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-yellow-300 text-slate-950 font-pixel text-[9px]">
                TURN {turnNumber} • {phase}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-emerald-900/90 border border-emerald-400 text-emerald-200 text-[10px] font-black flex items-center gap-1">
                <Globe className="w-3 h-3" /> Sân: {fieldCfg.name}
              </span>
            </div>
            <span className="text-[10px] font-bold text-amber-200 mt-0.5">
              ✨ Hiệu ứng sân: {fieldCfg.bonusDesc}
            </span>
          </div>

          {/* HUD Máu Đối Thủ + Bài Úp Trên Tay Đối Thủ (Góc Trên Phải như ảnh mẫu) */}
          <div className="flex items-center gap-3">
            {/* Các lá bài trên tay đối thủ xếp chồng nhỏ như ảnh mẫu */}
            <div className="hidden md:flex items-center -space-x-2 mr-2" title={`Đối thủ đang cầm ${aiHandCount} lá bài`}>
              {Array.from({ length: Math.min(aiHandCount, 6) }).map((_, i) => (
                <div
                  key={i}
                  className="w-6 h-9 rounded-sm border border-yellow-300 bg-gradient-to-b from-indigo-900 to-slate-950 shadow flex items-center justify-center"
                >
                  <div className="w-2.5 h-3.5 rounded-full border border-amber-400/60" />
                </div>
              ))}
              <span className="ml-3 px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-black text-amber-300">
                {aiHandCount} lá
              </span>
            </div>

            <div className="text-right">
              <div className="flex items-center justify-end gap-2">
                <span className="text-xs font-black text-rose-400">
                  {aiLP} / {GAME_CFG.START_LP} LP
                </span>
                <span className="font-pixel text-[10px] text-rose-300 uppercase">
                  {selectedOpponent.name.split(' ')[0]}
                </span>
              </div>
              <div className="w-40 h-3 rounded bg-slate-800 border border-white/40 overflow-hidden mt-1 ml-auto">
                <div
                  className="h-full bg-gradient-to-r from-rose-600 via-orange-500 to-amber-300 transition-all duration-500"
                  style={{ width: `${Math.min(100, (aiLP / GAME_CFG.START_LP) * 100)}%` }}
                />
              </div>
            </div>

            <div className="w-11 h-11 rounded-lg border-2 border-rose-400 bg-slate-800 flex items-center justify-center text-2xl shadow">
              {selectedOpponent.avatarEmoji}
            </div>
          </div>
        </div>

        {/* 2. MẶT ĐẤT CHIẾN TRƯỜNG 2.5D: TRÁI (BẠN) ĐỐI ĐẦU PHẢI (ĐỐI THỦ) */}
        <div
          className={`relative z-20 min-h-[430px] bg-gradient-to-b ${fieldCfg.groundGradient} px-3 py-4 flex flex-col justify-between`}
          style={{
            backgroundImage: `radial-gradient(${fieldCfg.grassPatternColor} 2px, transparent 2px)`,
            backgroundSize: '20px 20px'
          }}
        >
          {/* Hàng Góc Trên Sân: Bia Đá Mộ Bài Bạn (Trái) & Bia Đá Mộ Bài Địch + Cọc Bài Địch (Phải) */}
          <div className="flex items-center justify-between px-2">
            {/* Góc Mộ Bài Bên Trái (Của Bạn) */}
            <button
              onClick={onOpenPlayerGY}
              className="px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-purple-950 border-2 border-purple-400 text-purple-200 font-black text-xs flex items-center gap-1.5 shadow-[3px_3px_0px_#0f172a] transition"
            >
              <Skull className="w-4 h-4 text-purple-400" />
              <span>🪦 Mộ Bài Bạn ({playerGYCount})</span>
            </button>

            {/* Nút Tấn Công Trực Diện nổi bật giữa sân khi địch trống quái */}
            {turnOwner === 'PLAYER' &&
              phase === 'BATTLE' &&
              selectedAttackerSlot !== null &&
              !enemyHasMonsters && (
                <button
                  onClick={() => onAttackTarget(selectedAttackerSlot, 'DIRECT')}
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-rose-500 via-amber-400 to-yellow-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-2 animate-bounce"
                >
                  <Swords className="w-4 h-4" />
                  <span>⚡ LAO TỚI TẤN CÔNG TRỰC DIỆN ({selectedOpponent.name})!</span>
                </button>
              )}

            {/* Góc Mộ Bài & Cọc Bộ Bài Bên Phải (Của Đối Thủ) */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={onOpenAiGY}
                className="px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-rose-950 border-2 border-rose-400 text-rose-200 font-black text-xs flex items-center gap-1.5 shadow-[3px_3px_0px_#0f172a] transition"
              >
                <Skull className="w-4 h-4 text-rose-400" />
                <span>🪦 Mộ Địch ({aiGYCount})</span>
              </button>

              {/* Cọc Bộ Bài 3D của Địch ở góc trên phải như ảnh mẫu */}
              <div className="px-3 py-1.5 rounded-lg bg-indigo-950 border-2 border-amber-400 text-amber-300 font-black text-xs shadow-[4px_4px_0px_#0f172a]">
                📚 Deck Địch: {aiDeckCount}
              </div>
            </div>
          </div>

          {/* KHU VỰC ĐỐI ĐẦU NGANG 2.5D: [NHÂN VẬT MINI TRÁI + 2 HÀNG BẠN]  VS  [2 HÀNG ĐỊCH + NHÂN VẬT MINI PHẢI] */}
          <div className="grid grid-cols-12 gap-2 items-center my-auto py-2">
            {/* CỘT 1 (2 cols): NHÂN VẬT MINI BẠN Ở BÊN TRÁI */}
            <div className="col-span-2 flex flex-col items-center justify-center text-center select-none">
              <div className="relative">
                {/* Đế đứng Pixel dưới chân Bài thủ */}
                <div className="w-20 h-24 rounded-2xl border-[3px] border-slate-950 bg-gradient-to-b from-amber-300 via-yellow-400 to-amber-600 shadow-[4px_4px_0px_#0f172a] flex flex-col items-center justify-center animate-float">
                  <span className="text-4xl">🧙‍♂️</span>
                  <span className="mt-1 px-1.5 py-0.2 rounded bg-slate-950 text-yellow-300 font-pixel text-[8px]">
                    YUGI
                  </span>
                </div>
                {turnOwner === 'PLAYER' && (
                  <span className="absolute -top-3 -right-2 px-1.5 py-0.5 rounded bg-emerald-400 border-2 border-slate-950 text-slate-950 font-black text-[8px] shadow">
                    ĐANG ĐI!
                  </span>
                )}
              </div>
              <span className="mt-1.5 text-[10px] font-black text-white drop-shadow">
                {hasNormalSummoned ? '✓ Đã Triệu hồi' : '★ Còn 1 lượt Triệu hồi'}
              </span>
            </div>

            {/* CỘT 2 (2 cols): HÀNG BÀI ÚP PHÉP/BẪY CỦA BẠN (3 Ô DỌC BÊN TRÁI) */}
            <div className="col-span-2 flex flex-col items-center justify-around gap-1">
              <span className="text-[9px] font-black text-emerald-200 uppercase tracking-wider bg-black/40 px-2 py-0.5 rounded">
                Hàng Phép/Bẫy Bạn
              </span>
              {playerBackrow.map((item, idx) => (
                <BackrowPad25D
                  key={`pback-${idx}`}
                  item={item}
                  slotIndex={idx}
                  isPlayer={true}
                  onClick={() => {
                    if (item) onActivateSetBackrow(idx)
                  }}
                />
              ))}
            </div>

            {/* CỘT 3 (2 cols): HÀNG QUÁI THÚ 2.5D CỦA BẠN (3 Ô DỌC TIỀN TUYẾN TRÁI) */}
            <div className="col-span-2 flex flex-col items-center justify-around gap-1">
              <span className="text-[9px] font-black text-yellow-200 uppercase tracking-wider bg-black/40 px-2 py-0.5 rounded">
                Hàng Quái Thú Bạn
              </span>
              {playerMonsters.map((mon, idx) => {
                const isSelectedAttacker = selectedAttackerSlot === idx
                const canAttack =
                  turnOwner === 'PLAYER' &&
                  phase === 'BATTLE' &&
                  mon !== null &&
                  mon.position === 'ATK' &&
                  !mon.hasAttackedThisTurn
                const bonus = mon ? fieldCfg.atkBonusFn(mon.card) : 0

                return (
                  <MonsterUnit25D
                    key={`pmon-${idx}`}
                    monster={mon}
                    slotIndex={idx}
                    isPlayer={true}
                    isSelectedAttacker={isSelectedAttacker}
                    canAttack={canAttack}
                    canTogglePos={turnOwner === 'PLAYER' && phase === 'MAIN1'}
                    fieldBonusAtk={bonus}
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
                    onTogglePosition={(e) => {
                      e.stopPropagation()
                      onToggleMonsterPosition(idx)
                    }}
                  />
                )
              })}
            </div>

            {/* CỘT 4 (2 cols): HÀNG QUÁI THÚ 2.5D CỦA ĐỐI THỦ (3 Ô DỌC TIỀN TUYẾN PHẢI) */}
            <div className="col-span-2 flex flex-col items-center justify-around gap-1">
              <span className="text-[9px] font-black text-rose-200 uppercase tracking-wider bg-black/40 px-2 py-0.5 rounded">
                Hàng Quái Thú Địch
              </span>
              {aiMonsters.map((mon, idx) => {
                const isTargetable =
                  turnOwner === 'PLAYER' &&
                  phase === 'BATTLE' &&
                  selectedAttackerSlot !== null &&
                  mon !== null
                const bonus = mon ? fieldCfg.atkBonusFn(mon.card) : 0

                return (
                  <MonsterUnit25D
                    key={`aimon-${idx}`}
                    monster={mon}
                    slotIndex={idx}
                    isPlayer={false}
                    isTargetable={isTargetable}
                    fieldBonusAtk={bonus}
                    onClick={() => {
                      if (isTargetable && selectedAttackerSlot !== null) {
                        onAttackTarget(selectedAttackerSlot, idx)
                      } else if (mon) {
                        onInspectCard(mon.card)
                      }
                    }}
                  />
                )
              })}
            </div>

            {/* CỘT 5 (2 cols): HÀNG BÀI ÚP PHÉP/BẪY CỦA ĐỐI THỦ (3 Ô DỌC BÊN PHẢI) */}
            <div className="col-span-2 flex flex-col items-center justify-around gap-1">
              <span className="text-[9px] font-black text-rose-200 uppercase tracking-wider bg-black/40 px-2 py-0.5 rounded">
                Hàng Phép/Bẫy Địch
              </span>
              {aiBackrow.map((item, idx) => (
                <BackrowPad25D
                  key={`aiback-${idx}`}
                  item={item}
                  slotIndex={idx}
                  isPlayer={false}
                />
              ))}
            </div>

            {/* CỘT 6 (2 cols): NHÂN VẬT MINI ĐỐI THỦ Ở BÊN PHẢI + BẢNG NÚT PIXEL (YOUR TURN / FIGHT / END) */}
            <div className="col-span-2 flex flex-col items-center justify-between gap-3 select-none">
              {/* Nhân vật Mini Đối thủ */}
              <div className="relative flex flex-col items-center">
                <div className="w-20 h-24 rounded-2xl border-[3px] border-slate-950 bg-gradient-to-b from-rose-300 via-rose-400 to-purple-700 shadow-[4px_4px_0px_#0f172a] flex flex-col items-center justify-center animate-float">
                  <span className="text-4xl">{selectedOpponent.avatarEmoji}</span>
                  <span className="mt-1 px-1.5 py-0.2 rounded bg-slate-950 text-rose-300 font-pixel text-[8px] truncate max-w-[70px]">
                    {selectedOpponent.name.split(' ')[0]}
                  </span>
                </div>
                {turnOwner === 'AI' && (
                  <span className="absolute -top-3 -left-2 px-1.5 py-0.5 rounded bg-amber-300 border-2 border-slate-950 text-slate-950 font-black text-[8px] animate-bounce">
                    ĐANG ĐÁNH...
                  </span>
                )}
              </div>

              {/* CỤM BẢNG HIỆU NÚT BẤM PIXEL BÊN PHẢI (ĐÚNG NHƯ ẢNH MẪU: YOUR TURN / FIGHT / END) */}
              <div className="w-28 space-y-2">
                <div className="w-full py-2 px-2 rounded bg-slate-900 border-[3px] border-slate-950 shadow-[3px_3px_0px_#0f172a] text-center">
                  <div className="font-pixel text-[9px] text-yellow-300 leading-tight">
                    {turnOwner === 'PLAYER' ? 'YOUR TURN' : 'ENEMY TURN'}
                  </div>
                  <div className="text-[9px] font-black text-emerald-300 mt-0.5">
                    {phase === 'MAIN1' ? 'Dàn Trận' : 'Chiến Đấu'}
                  </div>
                </div>

                {/* Nút Dung Hợp Anime (Sáng lên khi có đủ nguyên liệu) */}
                {turnOwner === 'PLAYER' && phase === 'MAIN1' && availableFusions.length > 0 && (
                  <button
                    onClick={() => onPerformFusion(availableFusions[0])}
                    className="w-full py-2 px-2 rounded bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:brightness-110 text-white font-black text-[10px] pixel-btn flex items-center justify-center gap-1 animate-pulse"
                    title={`Dung hợp: ${availableFusions[0].description}`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>DUNG HỢP!</span>
                  </button>
                )}

                {/* Nút FIGHT (Chuyển sang Battle Phase) */}
                {turnOwner === 'PLAYER' && phase === 'MAIN1' && (
                  <button
                    onClick={onEnterBattlePhase}
                    className="w-full py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-pixel text-[10px] pixel-btn"
                  >
                    FIGHT
                  </button>
                )}

                {/* Nút END (Kết thúc lượt) */}
                {turnOwner === 'PLAYER' && (
                  <button
                    onClick={onEndTurn}
                    className="w-full py-2 rounded bg-rose-600 hover:bg-rose-500 text-white font-pixel text-[10px] pixel-btn"
                  >
                    END
                  </button>
                )}

                <button
                  onClick={onExitDuel}
                  className="w-full py-1 rounded bg-white/80 hover:bg-rose-200 border-2 border-slate-950 text-slate-950 font-black text-[9px] flex items-center justify-center gap-1"
                >
                  <LogOut className="w-3 h-3" />
                  <span>Thoát</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. KHAY BÀI TRÊN TAY Ở CẠNH DƯỚI CÙNG + CỌC BỘ BÀI 3D GÓC DƯỚI TRÁI (NHƯ ẢNH MẪU) */}
        <div className="relative z-30 bg-slate-950/90 border-t-[3px] border-slate-950 p-3 space-y-2">
          {/* Thanh Menu Hành Động Khi Chọn 1 Lá Bài Dưới Tay */}
          {selectedHandCard && turnOwner === 'PLAYER' && phase === 'MAIN1' && (
            <div className="flex flex-wrap items-center justify-center gap-2 bg-amber-100 px-3 py-2 rounded-lg border-2 border-slate-950 shadow">
              <span className="text-xs font-black text-slate-950 mr-1">
                🃏 [{selectedHandCard.vietnameseName}]:
              </span>

              {selectedHandCard.category === 'MONSTER' && (
                <>
                  <button
                    onClick={() => onSummonMonster(selectedHandIndex!, 'ATK')}
                    className="px-3 py-1 rounded bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1"
                  >
                    <Swords className="w-3.5 h-3.5" />
                    <span>Triệu Hồi Công (ATK {selectedHandCard.atk})</span>
                  </button>
                  <button
                    onClick={() => onSummonMonster(selectedHandIndex!, 'DEF')}
                    className="px-3 py-1 rounded bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1"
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
                    className="px-3 py-1 rounded bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Kích Hoạt Phép Ngay</span>
                  </button>
                  <button
                    onClick={() => onSetSpellTrapFromHand(selectedHandIndex!)}
                    className="px-3 py-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-950 font-black text-xs pixel-btn"
                  >
                    Úp Xuống Hàng Sau
                  </button>
                </>
              )}

              {selectedHandCard.category === 'TRAP' && (
                <button
                  onClick={() => onSetSpellTrapFromHand(selectedHandIndex!)}
                  className="px-3 py-1 rounded bg-rose-400 hover:bg-rose-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Úp Bẫy Phản Đòn</span>
                </button>
              )}

              <button
                onClick={() => onInspectCard(selectedHandCard)}
                className="px-2.5 py-1 rounded bg-white hover:bg-yellow-200 border-2 border-slate-900 text-slate-950 font-black text-xs flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Phóng To OCG</span>
              </button>
            </div>
          )}

          {/* Cọc Bộ Bài 3D (Góc Dưới Trái) + Các Lá Bài Trên Tay Xếp Ngang (Ở Giữa Dưới Cùng) */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Cọc Bộ Bài 3D của Bạn ở góc dưới trái giống hệt ảnh mẫu */}
            <div className="flex items-center gap-3 pl-2">
              <div
                className="relative w-20 h-14 rounded-md border-[3px] border-yellow-400 bg-gradient-to-br from-indigo-900 via-blue-950 to-slate-950 shadow-[5px_5px_0px_#f59e0b] flex flex-col items-center justify-center select-none"
                title="Cọc Bộ Bài Của Bạn (Mỗi lượt tự động rút 1 lá)"
              >
                <span className="font-pixel text-[8px] text-yellow-300">DECK</span>
                <span className="text-xs font-black text-white">{playerDeckCount} lá</span>
              </div>
            </div>

            {/* Dãy Thẻ Bài Trên Tay Đặt Ở Dưới Cùng */}
            <div className="flex-1 flex flex-wrap items-center justify-center gap-3 min-h-[155px]">
              {playerHand.length === 0 ? (
                <p className="text-xs font-bold text-slate-400">
                  Bạn đã đánh hết bài trên tay. Đầu lượt sau sẽ rút 1 lá mới!
                </p>
              ) : (
                playerHand.map((card, idx) => (
                  <div key={`${card.id}-hand-${idx}`} className="transition-transform">
                    <Card
                      card={card}
                      size="xs"
                      selected={selectedHandIndex === idx}
                      onClick={() => onSelectHandIndex(selectedHandIndex === idx ? null : idx)}
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
