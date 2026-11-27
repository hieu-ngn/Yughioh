import React, { useState } from 'react'
import { YugiohCard, CardRarity } from '../types/game'
import { Star, Shield, Sword, Sparkles, Flame, Zap } from 'lucide-react'

interface CardViewProps {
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
    label: 'COMMON',
    badgeClass: 'bg-slate-700 text-slate-200 border-slate-500',
    borderClass: 'border-slate-600/80',
    hasHolo: false
  },
  R: {
    label: 'RARE',
    badgeClass: 'bg-sky-900/90 text-sky-200 border-sky-400',
    borderClass: 'border-sky-400/80 shadow-sky-500/10',
    hasHolo: false
  },
  SR: {
    label: 'SUPER RARE',
    badgeClass: 'bg-purple-900/90 text-purple-200 border-purple-400',
    borderClass: 'border-purple-400/90 shadow-lg shadow-purple-500/20',
    hasHolo: true
  },
  UR: {
    label: 'ULTRA RARE',
    badgeClass: 'bg-amber-900/90 text-amber-200 border-amber-400',
    borderClass: 'border-amber-400 shadow-lg shadow-amber-500/30',
    hasHolo: true
  },
  SCR: {
    label: 'SECRET RARE',
    badgeClass: 'bg-gradient-to-r from-amber-500 via-pink-500 to-cyan-500 text-slate-950 font-black border-yellow-200',
    borderClass: 'border-yellow-300 shadow-xl shadow-amber-400/40 ring-1 ring-amber-300/50',
    hasHolo: true
  }
}

export const CardView: React.FC<CardViewProps> = ({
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

  // Frame styling based on card category & divine
  const getFrameBackground = () => {
    if (card.attribute === 'DIVINE') {
      return 'bg-gradient-to-b from-amber-600/95 via-yellow-800/95 to-slate-950'
    }
    if (card.category === 'MONSTER') {
      if (card.effectType !== 'NONE') {
        return 'bg-gradient-to-b from-orange-800/95 via-amber-950/95 to-slate-950'
      }
      return 'bg-gradient-to-b from-amber-700/90 via-yellow-950/95 to-slate-950'
    }
    if (card.category === 'SPELL') {
      return 'bg-gradient-to-b from-teal-700/95 via-emerald-950/95 to-slate-950'
    }
    return 'bg-gradient-to-b from-rose-700/95 via-purple-950/95 to-slate-950'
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
        className={`${sizeDimensions} ${defenseMode ? 'rotate-90 scale-90' : ''} relative rounded-xl border-2 border-amber-700/80 bg-gradient-to-br from-[#3b1d11] via-[#1f0f09] to-[#0d0604] shadow-lg flex items-center justify-center cursor-pointer transition-all duration-200 hover:border-amber-400 select-none overflow-hidden`}
      >
        {/* Classic Yu-Gi-Oh Vortex Back Pattern */}
        <div className="w-[82%] h-[86%] rounded-lg border border-amber-600/40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-700/40 via-red-950/80 to-black flex items-center justify-center">
          <div className="w-12 h-16 rounded-full border-2 border-amber-500/40 bg-black/70 rotate-12 flex items-center justify-center shadow-inner">
            <Sparkles className="w-5 h-5 text-amber-500/60" />
          </div>
        </div>
        {badgeText && (
          <span className="absolute bottom-1 inset-x-1 text-center bg-black/80 text-amber-300 text-[9px] font-bold py-0.5 rounded">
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
        selected ? 'ring-2 ring-amber-400 -translate-y-2 shadow-xl shadow-amber-500/40' : ''
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer card-3d-hover'} relative rounded-xl border-2 p-1.5 flex flex-col justify-between select-none overflow-hidden transition-all`}
    >
      {/* Holographic Foil Overlay for SR / UR / SCR */}
      {rarityInfo.hasHolo && (
        <div className="pointer-events-none absolute inset-0 holo-glare z-10 opacity-75" />
      )}

      {/* Top Bar: Name & Attribute/Category Badge */}
      <div className="relative z-20 flex items-center justify-between gap-1 bg-black/45 px-1.5 py-1 rounded border border-white/15">
        <div className="truncate font-bold tracking-tight text-amber-100 leading-tight" title={`${card.vietnameseName} (${card.name})`}>
          {size === 'xs' ? card.vietnameseName : card.vietnameseName}
        </div>
        <span className="shrink-0 text-[9px] font-black px-1 py-0.2 rounded bg-white/10 text-amber-300">
          {card.category === 'MONSTER' ? card.attribute?.slice(0, 3) : card.category}
        </span>
      </div>

      {/* Level Stars OR Spell/Trap Subtype */}
      <div className="relative z-20 flex items-center justify-between px-1 my-0.5">
        {card.category === 'MONSTER' && card.level ? (
          <div className="flex items-center gap-0.5 overflow-hidden">
            {Array.from({ length: Math.min(card.level, size === 'xs' ? 5 : 10) }).map((_, i) => (
              <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-300 drop-shadow" />
            ))}
            {size === 'xs' && card.level > 5 && (
              <span className="text-[9px] text-amber-300 font-bold">Lv.{card.level}</span>
            )}
          </div>
        ) : (
          <span className="text-[9px] font-semibold text-emerald-200 flex items-center gap-0.5">
            {card.category === 'SPELL' ? <Zap className="w-2.5 h-2.5 text-emerald-300" /> : <Flame className="w-2.5 h-2.5 text-rose-300" />}
            [{card.race}]
          </span>
        )}

        <span className={`text-[8px] px-1 py-0.2 rounded border font-bold ${rarityInfo.badgeClass}`}>
          {card.rarity}
        </span>
      </div>

      {/* Artwork Frame */}
      <div className="relative z-20 flex-1 mx-0.5 my-0.5 rounded border border-amber-200/30 overflow-hidden bg-slate-950 flex items-center justify-center">
        {!imgError ? (
          <img
            src={card.imageUrl}
            alt={card.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${card.artColor} flex flex-col items-center justify-center p-2 text-center`}>
            <Sparkles className="w-6 h-6 text-white/80 mb-1" />
            <span className="text-[10px] font-cinzel font-bold text-white drop-shadow">{card.name}</span>
          </div>
        )}

        {/* Effect Indicator Pill */}
        {card.effectType !== 'NONE' && size !== 'xs' && (
          <span className="absolute bottom-1 right-1 bg-black/75 backdrop-blur-sm text-amber-300 border border-amber-400/40 text-[8px] font-semibold px-1.5 py-0.5 rounded">
            ✨ Hiệu ứng
          </span>
        )}

        {/* Inventory or In-Deck Counter Overlay */}
        {count !== undefined && (
          <span className="absolute top-1 left-1 bg-slate-950/90 border border-amber-400/50 text-amber-300 text-[10px] font-black px-1.5 py-0.5 rounded shadow">
            x{count}
          </span>
        )}
        {inDeckCount !== undefined && inDeckCount > 0 && (
          <span className="absolute top-1 right-1 bg-emerald-600/95 border border-emerald-300 text-white text-[10px] font-black px-1.5 py-0.5 rounded shadow">
            Trong Bộ: {inDeckCount}
          </span>
        )}
      </div>

      {/* Description Box (Hidden in xs size) */}
      {showDescription && size !== 'xs' && (
        <div className="relative z-20 bg-black/60 border border-white/15 rounded p-1 my-0.5 text-[9px] text-slate-200 leading-snug line-clamp-2 min-h-[28px]">
          {card.description}
        </div>
      )}

      {/* Footer: Monster ATK / DEF or Spell / Trap Label */}
      <div className="relative z-20 bg-black/75 border border-white/15 rounded px-1.5 py-0.5 flex items-center justify-between text-[10px] font-bold">
        {card.category === 'MONSTER' ? (
          <>
            <span className={`flex items-center gap-0.5 ${displayAtk && card.atk && displayAtk > card.atk ? 'text-emerald-400' : displayAtk && card.atk && displayAtk < card.atk ? 'text-rose-400' : 'text-amber-300'}`}>
              <Sword className="w-2.5 h-2.5 text-red-400" />
              {displayAtk}
            </span>
            <span className={`flex items-center gap-0.5 ${displayDef && card.def && displayDef > card.def ? 'text-emerald-400' : 'text-sky-300'}`}>
              <Shield className="w-2.5 h-2.5 text-sky-400" />
              {displayDef}
            </span>
          </>
        ) : (
          <span className="w-full text-center text-[9px] tracking-wider uppercase text-slate-300">
            {card.category === 'SPELL' ? '⚡ BÀI PHÉP THUẬT' : '🪤 BÀI CẠM BẪY'}
          </span>
        )}
      </div>

      {badgeText && (
        <div className="absolute inset-x-0 bottom-7 z-30 flex justify-center pointer-events-none">
          <span className="bg-amber-500 text-slate-950 font-black text-[9px] px-2 py-0.5 rounded-full shadow-lg">
            {badgeText}
          </span>
        </div>
      )}
    </div>
  )
}
