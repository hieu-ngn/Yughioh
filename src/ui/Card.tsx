// ============================================================================
// GIAO DIỆN THẺ BÀI PIXEL PHONG CÁCH YU-GI-OH! H5 (src/ui/Card.tsx)
// Khung màu tươi sáng, viền Pixel rõ nét, chỉ số ATK/DEF & Sao nổi bật chuẩn H5
// ============================================================================

import React, { useState } from 'react'
import { YugiohCard, CardRarity } from '../types/game'
import { Star, Shield, Sword, Sparkles, Flame, Zap } from 'lucide-react'

interface CardProps {
  card: YugiohCard
  size?: 'xs' | 'sm' | 'md' | 'lg'
  count?: number
  inDeckCount?: number
  faceDown?: boolean
  defenseMode?: boolean
  onClick?: () => void
  selected?: boolean
  disabled?: boolean
  showDescription?: boolean
  customAtk?: number
  customDef?: number
  badgeText?: string
}

export const RARITY_CONFIG: Record<CardRarity, { label: string; badgeClass: string; borderClass: string; hasHolo: boolean }> = {
  N: {
    label: 'N',
    badgeClass: 'bg-slate-200 text-slate-900 border-slate-900',
    borderClass: 'border-slate-900 shadow-[3px_3px_0px_#1e293b]',
    hasHolo: false
  },
  R: {
    label: 'R',
    badgeClass: 'bg-sky-400 text-slate-950 border-slate-900',
    borderClass: 'border-blue-900 shadow-[3px_3px_0px_#1e3a8a]',
    hasHolo: false
  },
  SR: {
    label: 'SR',
    badgeClass: 'bg-purple-500 text-white border-slate-900',
    borderClass: 'border-purple-900 shadow-[3px_3px_0px_#581c87]',
    hasHolo: true
  },
  UR: {
    label: 'UR',
    badgeClass: 'bg-amber-400 text-slate-950 border-slate-900',
    borderClass: 'border-amber-900 shadow-[4px_4px_0px_#b45309] ring-2 ring-amber-400',
    hasHolo: true
  },
  SCR: {
    label: 'SSR',
    badgeClass: 'bg-gradient-to-r from-rose-500 via-amber-400 to-cyan-400 text-slate-950 font-black border-slate-900',
    borderClass: 'border-rose-900 shadow-[4px_4px_0px_#9f1239] ring-2 ring-yellow-400',
    hasHolo: true
  }
}

export const Card: React.FC<CardProps> = ({
  card,
  size = 'md',
  count,
  inDeckCount,
  faceDown = false,
  defenseMode = false,
  onClick,
  selected = false,
  disabled = false,
  showDescription = true,
  customAtk,
  customDef,
  badgeText
}) => {
  const [imgError, setImgError] = useState(false)
  const rarityInfo = RARITY_CONFIG[card.rarity]

  // Tông màu khung thẻ bài chuẩn Yu-Gi-Oh! H5 (Tươi sáng, rõ loại bài)
  const getFrameBackground = () => {
    if (card.attribute === 'DIVINE') {
      return 'bg-gradient-to-b from-yellow-300 via-amber-400 to-orange-500'
    }
    if (card.category === 'MONSTER') {
      if (card.effectType !== 'NONE') {
        // Quái thú Hiệu ứng (Cam H5)
        return 'bg-gradient-to-b from-orange-300 via-orange-400 to-amber-600'
      }
      // Quái thú Thường (Vàng cát H5)
      return 'bg-gradient-to-b from-amber-200 via-yellow-300 to-amber-500'
    }
    if (card.category === 'SPELL') {
      // Bài Phép (Xanh ngọc lục bảo H5)
      return 'bg-gradient-to-b from-emerald-300 via-teal-400 to-emerald-600'
    }
    // Bài Bẫy (Hồng tím H5)
    return 'bg-gradient-to-b from-pink-300 via-rose-400 to-purple-600'
  }

  const sizeDimensions = {
    xs: 'w-24 h-36 text-[10px]',
    sm: 'w-32 h-48 text-xs',
    md: 'w-44 h-64 text-xs',
    lg: 'w-60 h-88 text-sm'
  }[size]

  if (faceDown) {
    return (
      <div
        onClick={!disabled ? onClick : undefined}
        className={`${sizeDimensions} ${defenseMode ? 'rotate-90 scale-90' : ''} relative rounded-md border-[3px] border-slate-900 bg-gradient-to-br from-amber-700 via-red-800 to-amber-950 shadow-[3px_3px_0px_#0f172a] flex items-center justify-center cursor-pointer transition-all duration-150 hover:-translate-y-1 select-none overflow-hidden`}
      >
        <div className="w-[82%] h-[86%] rounded border-2 border-amber-400 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500 via-red-900 to-slate-950 flex items-center justify-center">
          <div className="w-11 h-14 rounded-full border-2 border-yellow-300 bg-amber-950 rotate-12 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-yellow-300" />
          </div>
        </div>
        {badgeText && (
          <span className="absolute bottom-1 inset-x-1 text-center bg-yellow-300 border-2 border-slate-900 text-slate-950 text-[9px] font-black py-0.5 rounded">
            {badgeText}
          </span>
        )}
      </div>
    )
  }

  const displayAtk = customAtk !== undefined ? customAtk : card.atk
  const displayDef = customDef !== undefined ? customDef : card.def

  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={`${sizeDimensions} ${defenseMode ? 'rotate-90 scale-90' : ''} ${getFrameBackground()} ${rarityInfo.borderClass} ${
        selected ? 'ring-4 ring-rose-500 -translate-y-3' : ''
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer card-3d-hover'} relative rounded-md border-[3px] p-1.5 flex flex-col justify-between select-none overflow-hidden transition-all`}
    >
      {rarityInfo.hasHolo && (
        <div className="pointer-events-none absolute inset-0 holo-glare z-10 opacity-75" />
      )}

      {/* Thanh Tên Bài & Hệ chuẩn H5 */}
      <div className="relative z-20 flex items-center justify-between gap-1 bg-white/90 px-1.5 py-0.5 rounded border-2 border-slate-900 shadow-sm">
        <div className="truncate font-extrabold tracking-tight text-slate-950 leading-tight" title={`${card.vietnameseName} (${card.name})`}>
          {card.vietnameseName}
        </div>
        <span className="shrink-0 text-[8px] font-black px-1 py-0.2 rounded bg-slate-900 text-amber-300">
          {card.category === 'MONSTER' ? card.attribute?.slice(0, 3) : card.category}
        </span>
      </div>

      {/* Thanh Sao (Level) & Nhãn Độ Hiếm H5 (N / R / SR / UR / SSR) */}
      <div className="relative z-20 flex items-center justify-between px-0.5 my-0.5">
        {card.category === 'MONSTER' && card.level ? (
          <div className="flex items-center gap-0.5 overflow-hidden bg-slate-900/80 px-1.5 py-0.5 rounded-full">
            {Array.from({ length: Math.min(card.level, size === 'xs' ? 4 : 8) }).map((_, i) => (
              <Star key={i} className="w-2.5 h-2.5 fill-yellow-400 text-yellow-300" />
            ))}
            {card.level > (size === 'xs' ? 4 : 8) && (
              <span className="text-[8px] text-yellow-300 font-black ml-0.5">★{card.level}</span>
            )}
          </div>
        ) : (
          <span className="text-[8px] font-black text-slate-950 bg-white/80 border border-slate-900 px-1 rounded flex items-center gap-0.5">
            {card.category === 'SPELL' ? <Zap className="w-2.5 h-2.5 text-emerald-700" /> : <Flame className="w-2.5 h-2.5 text-rose-700" />}
            {card.category === 'SPELL' ? 'PHÉP' : 'BẪY'}
          </span>
        )}

        <span className={`text-[8px] px-1.5 py-0.2 rounded border-2 font-black ${rarityInfo.badgeClass}`}>
          {rarityInfo.label}
        </span>
      </div>

      {/* Khung Hình Ảnh Nhân Vật / Quái Thú */}
      <div className="relative z-20 flex-1 mx-0.5 my-0.5 rounded border-2 border-slate-900 overflow-hidden bg-slate-900 flex items-center justify-center shadow-inner">
        {!imgError ? (
          <img
            src={card.imageUrl}
            alt={card.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${card.artColor} flex flex-col items-center justify-center p-2 text-center`}>
            <Sparkles className="w-6 h-6 text-white mb-1" />
            <span className="text-[10px] font-bold text-white">{card.name}</span>
          </div>
        )}

        {/* Huy hiệu Hiệu ứng góc dưới ảnh */}
        {card.effectType !== 'NONE' && size !== 'xs' && (
          <span className="absolute bottom-1 right-1 bg-yellow-300 text-slate-950 border-2 border-slate-900 text-[8px] font-black px-1.5 py-0.2 rounded shadow">
            ★ SKILL
          </span>
        )}

        {/* Số lượng sở hữu trong kho */}
        {count !== undefined && (
          <span className="absolute top-1 left-1 bg-slate-950 border-2 border-yellow-400 text-yellow-300 text-[10px] font-black px-1.5 py-0.2 rounded">
            x{count}
          </span>
        )}
        {inDeckCount !== undefined && inDeckCount > 0 && (
          <span className="absolute top-1 right-1 bg-emerald-500 border-2 border-slate-950 text-slate-950 text-[9px] font-black px-1.5 py-0.2 rounded">
            ĐÃ XẾP: {inDeckCount}
          </span>
        )}
      </div>

      {/* Hộp Mô Tả Kỹ Năng (Chuẩn H5 sáng rõ) */}
      {showDescription && size !== 'xs' && (
        <div className="relative z-20 bg-amber-50/95 border-2 border-slate-900 rounded p-1 my-0.5 text-[9px] text-slate-900 font-semibold leading-snug line-clamp-2 min-h-[28px]">
          {card.description}
        </div>
      )}

      {/* Thanh Chỉ Số ATK / DEF Đậm Rõ Chuẩn H5 */}
      <div className="relative z-20 bg-slate-950 border-2 border-slate-900 rounded px-1.5 py-0.5 flex items-center justify-between text-[10px] font-black">
        {card.category === 'MONSTER' ? (
          <>
            <span className={`flex items-center gap-0.5 ${displayAtk && card.atk && displayAtk > card.atk ? 'text-emerald-400' : displayAtk && card.atk && displayAtk < card.atk ? 'text-rose-400' : 'text-amber-300'}`}>
              <Sword className="w-2.5 h-2.5 text-rose-400" />
              {displayAtk}
            </span>
            <span className={`flex items-center gap-0.5 ${displayDef && card.def && displayDef > card.def ? 'text-emerald-400' : 'text-sky-300'}`}>
              <Shield className="w-2.5 h-2.5 text-sky-400" />
              {displayDef}
            </span>
          </>
        ) : (
          <span className="w-full text-center text-[9px] tracking-wider uppercase text-yellow-300">
            {card.category === 'SPELL' ? '⚡ THẺ PHÉP H5' : '🪤 THẺ BẪY H5'}
          </span>
        )}
      </div>

      {badgeText && (
        <div className="absolute inset-x-0 bottom-7 z-30 flex justify-center pointer-events-none">
          <span className="bg-yellow-300 border-2 border-slate-950 text-slate-950 font-black text-[9px] px-2 py-0.5 rounded shadow">
            {badgeText}
          </span>
        </div>
      )}
    </div>
  )
}
