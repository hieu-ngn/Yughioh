// ============================================================================
// ĐƠN VỊ QUÁI THÚ & BÀI ÚP HOLOGRAM 2.5D TRÊN SÂN ĐẤU NGANG (src/pages/duel/FieldUnit25D.tsx)
// Thiết kế đúng theo ảnh mẫu:
// - Dưới chân là TẤM THẺ BÀI nằm nghiêng phối cảnh 2.5D trên mặt cỏ/sàn đấu
// - Phía trên tấm thẻ bài là HÌNH ẢNH 2D CỦA QUÁI THÚ trồi đứng thẳng lên (Hologram)
// - Có thanh chỉ số ATK / DEF, sao cấp độ và nút đổi thế Công/Thủ ngay dưới chân
// ============================================================================

import React from 'react'
import { FieldMonster, FieldSpellTrap } from '../../types/game'
import { Swords, Shield, Star, RotateCw, Zap, Flame } from 'lucide-react'

interface MonsterUnit25DProps {
  monster: FieldMonster | null
  slotIndex: number
  isPlayer: boolean
  isSelectedAttacker?: boolean
  isTargetable?: boolean
  canAttack?: boolean
  canTogglePos?: boolean
  fieldBonusAtk?: number
  onClick?: () => void
  onTogglePosition?: (e: React.MouseEvent) => void
}

export const MonsterUnit25D: React.FC<MonsterUnit25DProps> = ({
  monster,
  slotIndex,
  isPlayer,
  isSelectedAttacker = false,
  isTargetable = false,
  canAttack = false,
  canTogglePos = false,
  fieldBonusAtk = 0,
  onClick,
  onTogglePosition
}) => {
  // Nếu ô trống: chỉ hiện bệ thẻ bài trống nằm nghiêng dưới mặt đất
  if (!monster) {
    return (
      <div className="relative w-32 h-32 flex flex-col items-center justify-end select-none">
        <div
          className={`w-28 h-16 rounded-md border-2 border-dashed ${
            isPlayer ? 'border-white/50 bg-black/20' : 'border-rose-200/50 bg-black/20'
          } flex items-center justify-center shadow-inner`}
          style={{
            transform: isPlayer
              ? 'perspective(320px) rotateX(52deg) skewX(-12deg)'
              : 'perspective(320px) rotateX(52deg) skewX(12deg)'
          }}
        >
          <span className="text-[9px] font-black text-white/60 uppercase tracking-wider">
            Quái #{slotIndex + 1}
          </span>
        </div>
      </div>
    )
  }

  const isDef = monster.position === 'DEF'
  const totalAtk = monster.currentAtk + fieldBonusAtk
  const totalDef = monster.currentDef + (fieldBonusAtk > 0 ? fieldBonusAtk : 0)

  // Màu viền hào quang Hologram theo Hệ hoặc phe
  const auraColor =
    monster.card.attribute === 'DIVINE'
      ? 'ring-yellow-300 shadow-[0_0_18px_rgba(250,204,21,0.85)]'
      : isSelectedAttacker
      ? 'ring-yellow-300 shadow-[0_0_16px_rgba(250,204,21,0.9)]'
      : isTargetable
      ? 'ring-rose-500 shadow-[0_0_16px_rgba(244,63,94,0.9)]'
      : isPlayer
      ? 'ring-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.5)]'
      : 'ring-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.5)]'

  return (
    <div
      onClick={onClick}
      className={`relative w-32 h-36 flex flex-col items-center justify-end cursor-pointer group select-none transition-transform duration-200 ${
        isSelectedAttacker
          ? isPlayer
            ? 'translate-x-3 -translate-y-1 scale-105'
            : '-translate-x-3 -translate-y-1 scale-105'
          : isTargetable
          ? 'animate-pulse scale-105'
          : 'hover:-translate-y-1'
      }`}
    >
      {/* 1. HÌNH ẢNH 2D QUÁI THÚ ĐỨNG TRỒI LÊN TRÊN TẤM THẺ BÀI (HOLOGRAM FIGURE) */}
      <div className="relative z-20 flex flex-col items-center -mb-4">
        {/* Nhãn hành động bay trên đầu */}
        {isTargetable && (
          <span className="mb-0.5 px-2 py-0.5 rounded bg-rose-600 border-2 border-slate-950 text-white font-black text-[9px] shadow animate-bounce">
            🎯 CHÉM!
          </span>
        )}
        {isSelectedAttacker && (
          <span className="mb-0.5 px-2 py-0.5 rounded bg-yellow-300 border-2 border-slate-950 text-slate-950 font-black text-[9px] shadow animate-bounce">
            ⚔️ CHỌN MỤC TIÊU!
          </span>
        )}
        {!isSelectedAttacker && !isTargetable && canAttack && (
          <span className="mb-0.5 px-1.5 py-0.2 rounded bg-amber-300 border border-slate-950 text-slate-950 font-black text-[8px] shadow">
            ⚔️ SẴN SÀNG
          </span>
        )}

        {/* Khung Hình Nhân Vật / Quái Thú 2D Đứng Trên Bệ Bài */}
        <div
          className={`relative w-20 h-20 rounded-xl border-[3px] border-slate-950 overflow-hidden bg-slate-900 ring-2 ${auraColor} animate-float`}
        >
          <img
            src={monster.card.imageUrl}
            alt={monster.card.name}
            className={`w-full h-full object-cover object-top ${
              !isPlayer ? 'scale-x-[-1]' : ''
            }`}
          />

          {/* Khiên chắn mờ nếu đang ở thế Phòng Thủ (DEF) */}
          {isDef && (
            <div className="absolute inset-0 bg-sky-900/45 flex items-center justify-center">
              <Shield className="w-9 h-9 text-sky-200 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]" />
            </div>
          )}

          {/* Cấp Sao góc trên nhân vật 2D */}
          <div className="absolute top-0.5 left-0.5 px-1 py-0.1 rounded bg-slate-950/85 border border-yellow-400/70 flex items-center gap-0.5 text-[8px] font-black text-yellow-300">
            <Star className="w-2 h-2 fill-yellow-300" />
            <span>{monster.card.level}</span>
          </div>
        </div>
      </div>

      {/* 2. TẤM THẺ BÀI NẰM NGHIÊNG DƯỚI CHÂN QUÁI THÚ (PERSPECTIVE CARD PAD) */}
      <div
        className={`relative z-10 w-28 h-14 rounded-md border-[3px] border-slate-950 shadow-[0_6px_0_rgba(15,23,42,0.85)] transition-transform ${
          monster.card.attribute === 'DIVINE'
            ? 'bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500'
            : monster.card.race.includes('Fusion')
            ? 'bg-gradient-to-r from-purple-300 via-violet-400 to-purple-500'
            : monster.card.effectType !== 'NONE'
            ? 'bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500'
            : 'bg-gradient-to-r from-amber-100 via-yellow-200 to-amber-300'
        }`}
        style={{
          transform: isPlayer
            ? `perspective(300px) rotateX(55deg) skewX(-12deg) ${isDef ? 'rotateZ(8deg)' : ''}`
            : `perspective(300px) rotateX(55deg) skewX(12deg) ${isDef ? 'rotateZ(-8deg)' : ''}`
        }}
      >
        {/* Viền trong của tấm thẻ bài dưới chân */}
        <div className="inset-1 absolute rounded border border-slate-900/50 bg-white/30 flex items-center justify-center">
          {/* Bóng đổ của quái thú 2D lên mặt thẻ bài */}
          <div className="w-14 h-5 rounded-full bg-slate-950/45 blur-[1px]" />
        </div>
      </div>

      {/* 3. BẢNG TÊN & CHỈ SỐ ATK / DEF GẮN NGAY DƯỚI MŨI THẺ BÀI */}
      <div className="relative z-30 -mt-2 flex flex-col items-center">
        <div className="px-2 py-0.5 rounded bg-slate-950 border-2 border-white shadow flex items-center gap-1.5 text-[10px] font-black">
          <span
            className={`flex items-center gap-0.5 ${
              !isDef ? 'text-amber-300' : 'text-slate-400'
            }`}
          >
            <Swords className="w-2.5 h-2.5 text-rose-400" />
            {totalAtk}
          </span>
          <span className="text-slate-600">/</span>
          <span
            className={`flex items-center gap-0.5 ${
              isDef ? 'text-sky-300' : 'text-slate-400'
            }`}
          >
            <Shield className="w-2.5 h-2.5 text-sky-400" />
            {totalDef}
          </span>
        </div>

        {/* Tên ngắn + Nút đổi Công/Thủ */}
        <div className="flex items-center gap-1 mt-0.5">
          <span className="max-w-[96px] truncate px-1.5 py-0.1 rounded bg-white/90 border border-slate-900 text-slate-950 text-[8.5px] font-black shadow-sm">
            {monster.card.vietnameseName}
          </span>

          {canTogglePos && (
            <button
              onClick={onTogglePosition}
              title="Đổi thế Công / Thủ"
              className="p-0.5 rounded bg-yellow-300 hover:bg-yellow-200 border border-slate-950 text-slate-950 shadow"
            >
              <RotateCw className="w-2.5 h-2.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// Ô BÀI PHÉP / BẪY ÚP NẰM NGHIÊNG 2.5D Ở HÀNG SAU (BackrowCardPad25D)
// ============================================================================

interface BackrowPad25DProps {
  item: FieldSpellTrap | null
  slotIndex: number
  isPlayer: boolean
  onClick?: () => void
}

export const BackrowPad25D: React.FC<BackrowPad25DProps> = ({
  item,
  slotIndex,
  isPlayer,
  onClick
}) => {
  if (!item) {
    return (
      <div className="relative w-24 h-20 flex flex-col items-center justify-center select-none">
        <div
          className="w-20 h-12 rounded border-2 border-dashed border-white/40 bg-black/20 flex items-center justify-center"
          style={{
            transform: isPlayer
              ? 'perspective(300px) rotateX(52deg) skewX(-12deg)'
              : 'perspective(300px) rotateX(52deg) skewX(12deg)'
          }}
        >
          <span className="text-[8px] font-black text-white/55 uppercase">
            Úp #{slotIndex + 1}
          </span>
        </div>
      </div>
    )
  }

  const isTrap = item.card.category === 'TRAP'

  return (
    <div
      onClick={onClick}
      className="relative w-24 h-24 flex flex-col items-center justify-center cursor-pointer group select-none hover:-translate-y-1 transition-transform"
    >
      {/* Biểu tượng lơ lửng nhỏ phía trên lá bài úp của Bạn */}
      {isPlayer ? (
        <div
          className={`z-20 -mb-2 px-1.5 py-0.5 rounded border-2 border-slate-950 text-[8px] font-black flex items-center gap-0.5 shadow ${
            isTrap ? 'bg-rose-400 text-slate-950' : 'bg-emerald-400 text-slate-950'
          }`}
        >
          {isTrap ? <Flame className="w-2.5 h-2.5" /> : <Zap className="w-2.5 h-2.5" />}
          <span>{isTrap ? 'BẪY ÚP' : 'KÍCH HOẠT'}</span>
        </div>
      ) : (
        <div className="z-20 -mb-2 px-1.5 py-0.5 rounded border border-slate-950 bg-amber-300 text-slate-950 text-[8px] font-black shadow">
          🪤 ĐANG ÚP
        </div>
      )}

      {/* Tấm thẻ bài úp nằm nghiêng trên mặt đất */}
      <div
        className="w-22 h-14 rounded-md border-[3px] border-slate-950 bg-gradient-to-br from-amber-700 via-red-900 to-stone-950 shadow-[0_5px_0_rgba(15,23,42,0.9)] flex items-center justify-center"
        style={{
          transform: isPlayer
            ? 'perspective(300px) rotateX(52deg) skewX(-12deg)'
            : 'perspective(300px) rotateX(52deg) skewX(12deg)'
        }}
      >
        <div className="w-12 h-8 rounded-full border-2 border-yellow-400/70 bg-black/75 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
        </div>
      </div>

      {isPlayer && (
        <span className="z-30 -mt-1 max-w-[90px] truncate px-1.5 py-0.1 rounded bg-slate-950 text-yellow-300 border border-white/60 text-[8px] font-bold">
          {item.card.vietnameseName}
        </span>
      )}
    </div>
  )
}
