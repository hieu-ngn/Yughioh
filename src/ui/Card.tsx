// ============================================================================
// GIAO DIỆN THẺ BÀI CHUẨN OCG/TCG 7 MÀU ĐẦY ĐỦ (src/ui/Card.tsx)
// Bố cục chuẩn Quốc tế:
// 1. Hộp Tên Bài dập nổi + Biểu tượng Hệ tròn góc phải trên
// 2. Hàng Sao Cấp Độ (Level Stars) căn phải hoặc Nhãn [SPELL CARD / TRAP CARD]
// 3. Khung Tranh Vuông (Artwork Frame) có viền kim loại + Lớp phủ Holographic
// 4. Hộp Mô Tả Viền Đôi chứa [Tộc Quái / Loại] + Nội dung + Dòng ATK/DEF ở đáy
// ============================================================================

import React, { useState } from 'react'
import { YugiohCard, CardRarity, MonsterAttribute } from '../types/game'
import { Star, Sparkles } from 'lucide-react'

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
    borderClass: 'border-slate-900 shadow-[3px_3px_0px_#1e3a8a]',
    hasHolo: false
  },
  SR: {
    label: 'SR',
    badgeClass: 'bg-purple-500 text-white border-slate-900',
    borderClass: 'border-slate-900 shadow-[3px_3px_0px_#581c87]',
    hasHolo: true
  },
  UR: {
    label: 'UR',
    badgeClass: 'bg-amber-400 text-slate-950 border-slate-900',
    borderClass: 'border-slate-900 shadow-[4px_4px_0px_#b45309] ring-2 ring-amber-400',
    hasHolo: true
  },
  SCR: {
    label: 'SSR',
    badgeClass: 'bg-gradient-to-r from-rose-500 via-amber-400 to-cyan-400 text-slate-950 font-black border-slate-900',
    borderClass: 'border-slate-950 shadow-[4px_4px_0px_#9f1239] ring-2 ring-yellow-400',
    hasHolo: true
  }
}

const ATTRIBUTE_BADGE: Record<MonsterAttribute, { bg: string; text: string; symbol: string }> = {
  DARK: { bg: 'bg-purple-900 text-purple-100 border-yellow-400', text: '闇', symbol: 'DARK' },
  LIGHT: { bg: 'bg-yellow-300 text-slate-950 border-amber-700', text: '光', symbol: 'LIGHT' },
  EARTH: { bg: 'bg-amber-800 text-amber-100 border-yellow-400', text: '地', symbol: 'EARTH' },
  WATER: { bg: 'bg-sky-600 text-white border-cyan-200', text: '水', symbol: 'WATER' },
  FIRE: { bg: 'bg-red-600 text-white border-yellow-300', text: '炎', symbol: 'FIRE' },
  WIND: { bg: 'bg-emerald-600 text-white border-lime-200', text: '風', symbol: 'WIND' },
  DIVINE: { bg: 'bg-gradient-to-br from-yellow-300 to-amber-600 text-slate-950 border-white', text: '神', symbol: 'DIV' }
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

  // 7 Màu Khung Thẻ Bài Chuẩn OCG/TCG (Normal, Effect, Fusion, Ritual, Divine, Spell, Trap)
  const getOcgFrameStyle = () => {
    if (card.attribute === 'DIVINE') {
      return 'bg-gradient-to-b from-yellow-300 via-amber-400 to-yellow-600'
    }
    if (card.category === 'MONSTER') {
      const raceLower = card.race.toLowerCase()
      if (raceLower.includes('fusion')) {
        // Quái thú Dung Hợp (Tím OCG)
        return 'bg-gradient-to-b from-purple-300 via-violet-400 to-purple-700'
      }
      if (raceLower.includes('ritual')) {
        // Quái thú Nghi Lễ (Xanh Lam OCG)
        return 'bg-gradient-to-b from-sky-300 via-blue-400 to-indigo-600'
      }
      if (card.effectType !== 'NONE' || raceLower.includes('effect')) {
        // Quái thú Hiệu Ứng (Cam OCG)
        return 'bg-gradient-to-b from-orange-300 via-orange-400 to-amber-700'
      }
      // Quái thú Thường (Vàng Cát OCG)
      return 'bg-gradient-to-b from-amber-200 via-yellow-300 to-amber-500'
    }
    if (card.category === 'SPELL') {
      // Bài Phép Thuật (Xanh Ngọc OCG)
      return 'bg-gradient-to-b from-emerald-300 via-teal-400 to-emerald-700'
    }
    // Bài Cạm Bẫy (Hồng Tím OCG)
    return 'bg-gradient-to-b from-pink-300 via-rose-400 to-purple-800'
  }

  const sizeDimensions = {
    xs: 'w-24 h-36 text-[9px]',
    sm: 'w-36 h-52 text-[10px]',
    md: 'w-48 h-72 text-xs',
    lg: 'w-64 h-96 text-sm'
  }[size]

  if (faceDown) {
    return (
      <div
        onClick={!disabled ? onClick : undefined}
        className={`${sizeDimensions} ${defenseMode ? 'rotate-90 scale-90' : ''} relative rounded-md border-[3px] border-slate-900 bg-gradient-to-br from-amber-800 via-red-900 to-stone-950 shadow-[3px_3px_0px_#0f172a] flex items-center justify-center cursor-pointer transition-all duration-150 hover:-translate-y-1 select-none overflow-hidden`}
      >
        <div className="w-[84%] h-[88%] rounded border-2 border-amber-500/80 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-600 via-red-950 to-black flex items-center justify-center">
          <div className="w-10 h-14 rounded-full border-2 border-yellow-400/80 bg-black/80 rotate-12 flex items-center justify-center shadow-inner">
            <Sparkles className="w-4 h-4 text-yellow-400" />
          </div>
        </div>
        {badgeText && (
          <span className="absolute bottom-1 inset-x-1 text-center bg-yellow-300 border-2 border-slate-900 text-slate-950 text-[8px] font-black py-0.5 rounded">
            {badgeText}
          </span>
        )}
      </div>
    )
  }

  const displayAtk = customAtk !== undefined ? customAtk : card.atk
  const displayDef = customDef !== undefined ? customDef : card.def
  const attrInfo = card.attribute ? ATTRIBUTE_BADGE[card.attribute] : null

  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={`${sizeDimensions} ${defenseMode ? 'rotate-90 scale-90' : ''} ${getOcgFrameStyle()} ${rarityInfo.borderClass} ${
        selected ? 'ring-4 ring-rose-500 -translate-y-3' : ''
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer card-3d-hover'} relative rounded-md border-[3px] p-1.5 flex flex-col justify-between select-none overflow-hidden transition-all`}
    >
      {rarityInfo.hasHolo && (
        <div className="pointer-events-none absolute inset-0 holo-glare z-10 opacity-75" />
      )}

      {/* 1. HỘP TÊN LÁ BÀI DẬP NỔI OCG/TCG + BIỂU TƯỢNG HỆ TRÒN */}
      <div className="relative z-20 flex items-center justify-between gap-1 bg-white/85 px-1.5 py-0.5 rounded-sm border-2 border-slate-900 shadow-inner">
        <div
          className="truncate font-black tracking-tight text-slate-950 leading-tight"
          title={`${card.vietnameseName} (${card.name})`}
        >
          {card.vietnameseName}
        </div>

        {card.category === 'MONSTER' && attrInfo ? (
          <span
            title={card.attribute}
            className={`shrink-0 w-4 h-4 rounded-full border flex items-center justify-center text-[8px] font-black leading-none shadow-sm ${attrInfo.bg}`}
          >
            {attrInfo.text}
          </span>
        ) : (
          <span
            className={`shrink-0 w-4 h-4 rounded-full border border-slate-900 flex items-center justify-center text-[8px] font-black leading-none ${
              card.category === 'SPELL' ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
            }`}
          >
            {card.category === 'SPELL' ? '魔' : '罠'}
          </span>
        )}
      </div>

      {/* 2. HÀNG SAO CẤP ĐỘ CĂN PHẢI (LEVEL STARS) HOẶC NHÃN [SPELL CARD / TRAP CARD] */}
      <div className="relative z-20 flex items-center justify-between px-1 my-0.5">
        <span className={`text-[8px] px-1 py-0.1 rounded border font-black ${rarityInfo.badgeClass}`}>
          {rarityInfo.label}
        </span>

        {card.category === 'MONSTER' && card.level ? (
          <div className="flex items-center justify-end gap-0.5 overflow-hidden">
            {Array.from({ length: Math.min(card.level, size === 'xs' ? 5 : 10) }).map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 border border-slate-950 flex items-center justify-center shadow-sm"
              >
                <Star className="w-2 h-2 fill-yellow-300 text-yellow-200" />
              </div>
            ))}
            {size === 'xs' && card.level > 5 && (
              <span className="text-[8px] text-slate-950 font-black bg-yellow-300 px-0.5 rounded">
                ★{card.level}
              </span>
            )}
          </div>
        ) : (
          <span className="text-[8px] font-black text-slate-950 tracking-tight">
            {card.category === 'SPELL' ? '【BÀI PHÉP / SPELL】' : '【BÀI BẪY / TRAP】'}
          </span>
        )}
      </div>

      {/* 3. KHUNG TRANH VUÔNG Ở GIỮA (OCG ARTWORK BOX) */}
      <div className="relative z-20 flex-1 mx-1 my-0.5 rounded-sm border-[2.5px] border-slate-800 shadow-[inset_0_0_4px_rgba(0,0,0,0.6)] overflow-hidden bg-slate-950 flex items-center justify-center">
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

        {/* Số lượng sở hữu / đã xếp vào Deck */}
        {count !== undefined && (
          <span className="absolute top-1 left-1 bg-slate-950/90 border border-yellow-400 text-yellow-300 text-[9px] font-black px-1.5 py-0.2 rounded">
            x{count}
          </span>
        )}
        {inDeckCount !== undefined && inDeckCount > 0 && (
          <span className="absolute top-1 right-1 bg-emerald-500 border border-slate-950 text-slate-950 text-[8px] font-black px-1 py-0.2 rounded">
            Deck: {inDeckCount}
          </span>
        )}
      </div>

      {/* 4. HỘP MÔ TẢ VIỀN ĐÔI OCG/TCG ([Tộc / Loại] + Mô tả + Dòng ATK/DEF ở đáy) */}
      <div className="relative z-20 bg-[#FFFBEB] border-2 border-slate-900 rounded-sm p-1 mt-0.5 flex flex-col justify-between shadow-inner">
        {showDescription && size !== 'xs' && (
          <div className="mb-0.5">
            <div className="text-[8px] font-black text-slate-900 leading-none mb-0.5 truncate">
              [{card.race}]
            </div>
            <div className="text-[8.5px] text-slate-800 font-semibold leading-tight line-clamp-2 min-h-[22px]">
              {card.description}
            </div>
          </div>
        )}

        {/* Dòng ATK / DEF ở đáy hộp mô tả chuẩn OCG/TCG */}
        <div className="border-t border-slate-900/40 pt-0.5 flex items-center justify-end gap-2 text-[9px] font-black text-slate-950">
          {card.category === 'MONSTER' ? (
            <>
              <span className={displayAtk && card.atk && displayAtk > card.atk ? 'text-emerald-700' : displayAtk && card.atk && displayAtk < card.atk ? 'text-rose-700' : 'text-slate-950'}>
                ATK/{displayAtk}
              </span>
              <span className={displayDef && card.def && displayDef > card.def ? 'text-emerald-700' : 'text-slate-950'}>
                DEF/{displayDef}
              </span>
            </>
          ) : (
            <span className="w-full text-center text-[8px] font-black text-slate-700 uppercase">
              {card.name}
            </span>
          )}
        </div>
      </div>

      {badgeText && (
        <div className="absolute inset-x-0 bottom-8 z-30 flex justify-center pointer-events-none">
          <span className="bg-yellow-300 border-2 border-slate-950 text-slate-950 font-black text-[8.5px] px-2 py-0.5 rounded shadow">
            {badgeText}
          </span>
        </div>
      )}
    </div>
  )
}
