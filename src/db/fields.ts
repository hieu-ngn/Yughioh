// ============================================================================
// DỮ LIỆU 6 MÔI TRƯỜNG SÂN ĐẤU 2.5D PIXEL ART (src/db/fields.ts)
// Mỗi ải cốt truyện có bối cảnh phông nền và hiệu ứng cộng ATK riêng chuẩn Anime!
// ============================================================================

import { DuelFieldId, YugiohCard } from '../types/game'

export interface DuelFieldConfig {
  id: DuelFieldId
  name: string
  bonusDesc: string
  skyGradient: string
  groundGradient: string
  grassPatternColor: string
  accentBorder: string
  atkBonusFn: (card: YugiohCard) => number
}

export const DUEL_FIELDS: Record<DuelFieldId, DuelFieldConfig> = {
  MEADOW: {
    id: 'MEADOW',
    name: 'Thảo Nguyên Xanh Domino',
    bonusDesc: '+200 ATK cho Chiến Binh (Warrior) & Thú Chiến (Beast-Warrior)',
    skyGradient: 'from-sky-300 via-cyan-200 to-emerald-200',
    groundGradient: 'from-emerald-500 via-green-600 to-emerald-800',
    grassPatternColor: 'rgba(16, 185, 129, 0.35)',
    accentBorder: 'border-emerald-900',
    atkBonusFn: (card) =>
      card.race.includes('Warrior') ? 200 : 0
  },
  FOREST: {
    id: 'FOREST',
    name: 'Rừng Rậm Đảo Vương Quốc Bài Thủ',
    bonusDesc: '+200 ATK cho Côn Trùng (Insect), Thú (Beast) & Đất (EARTH)',
    skyGradient: 'from-teal-400 via-emerald-300 to-lime-200',
    groundGradient: 'from-green-700 via-emerald-800 to-teal-950',
    grassPatternColor: 'rgba(34, 197, 94, 0.3)',
    accentBorder: 'border-green-950',
    atkBonusFn: (card) =>
      card.race.includes('Insect') || card.race.includes('Beast') || card.attribute === 'EARTH' ? 200 : 0
  },
  OCEAN: {
    id: 'OCEAN',
    name: 'Bờ Biển Đại Dương (Umi)',
    bonusDesc: '+200 ATK cho hệ NƯỚC (WATER), Cá & Hải Sản',
    skyGradient: 'from-sky-400 via-blue-300 to-cyan-200',
    groundGradient: 'from-blue-600 via-cyan-700 to-indigo-950',
    grassPatternColor: 'rgba(56, 189, 248, 0.35)',
    accentBorder: 'border-blue-950',
    atkBonusFn: (card) =>
      card.attribute === 'WATER' || card.race.includes('Aqua') || card.race.includes('Fish') || card.race.includes('Sea') ? 200 : 0
  },
  ALCATRAZ: {
    id: 'ALCATRAZ',
    name: 'Đỉnh Tháp Đấu Battle City',
    bonusDesc: '+200 ATK cho Rồng (Dragon), Máy Móc (Machine) & Hệ Ánh Sáng (LIGHT)',
    skyGradient: 'from-indigo-400 via-purple-300 to-amber-200',
    groundGradient: 'from-slate-600 via-slate-700 to-slate-900',
    grassPatternColor: 'rgba(148, 163, 184, 0.25)',
    accentBorder: 'border-slate-950',
    atkBonusFn: (card) =>
      card.race.includes('Dragon') || card.race.includes('Machine') || card.attribute === 'LIGHT' ? 200 : 0
  },
  ORICHALCOS: {
    id: 'ORICHALCOS',
    name: 'Vòng Tròn Phong Ấn Orichalcos',
    bonusDesc: '+500 ATK cho TẤT CẢ quái thú trên chiến trường!',
    skyGradient: 'from-emerald-400 via-teal-300 to-cyan-200',
    groundGradient: 'from-teal-800 via-emerald-900 to-slate-950',
    grassPatternColor: 'rgba(45, 212, 191, 0.35)',
    accentBorder: 'border-teal-950',
    atkBonusFn: () => 500
  },
  EGYPT: {
    id: 'EGYPT',
    name: 'Hoàng Cung Đá Vàng Ai Cập Cổ Đại',
    bonusDesc: '+300 ATK cho Pháp Sư (Spellcaster), Ác Ma (Fiend) & Thần Ai Cập (DIVINE)',
    skyGradient: 'from-amber-300 via-orange-200 to-yellow-100',
    groundGradient: 'from-amber-600 via-yellow-700 to-amber-950',
    grassPatternColor: 'rgba(245, 158, 11, 0.35)',
    accentBorder: 'border-amber-950',
    atkBonusFn: (card) =>
      card.attribute === 'DIVINE' || card.race.includes('Spellcaster') || card.race.includes('Fiend') ? 300 : 0
  }
}
