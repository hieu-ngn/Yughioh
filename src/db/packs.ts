// ============================================================================
// DỮ LIỆU GÓI BÀI SHOP & BỘ BÀI MẶC ĐỊNH ANIME (src/db/packs.ts)
// ============================================================================

import { BoosterPack } from '../types/game'

export const BOOSTER_PACKS: BoosterPack[] = [
  {
    id: 'LOB',
    code: 'DM-KINGDOM',
    name: 'Duelist Kingdom Legends',
    subtitle: 'Huyền Thoại Đảo Vương Quốc Bài Thủ',
    description: 'Chứa các lá bài cốt truyện Phần 1 của Yugi, Kaiba, Joey: Phù Thủy Áo Đen, Rồng Trắng Mắt Xanh, Kỵ Sĩ Gaia, Exodia, Kuriboh...',
    price: 100,
    accentColor: 'from-blue-600 via-cyan-500 to-indigo-800',
    coverCardId: 'blue-eyes-white-dragon',
    badgeText: 'ANIME SEASON 1 • 40+ CARDS'
  },
  {
    id: 'MRD',
    code: 'DM-BATTLECITY',
    name: 'Battle City & Joey/Mai/Weevil',
    subtitle: 'Giải Đấu Thành Phố Battle City',
    description: 'Chứa Rồng Đen Mắt Đỏ, Jinzo, Kiếm Sĩ Diệt Rồng Buster Blader, Chị Em Harpie, Nữ Hoàng Côn Trùng, Rồng Súng Liên Thanh, Mirror Force...',
    price: 120,
    accentColor: 'from-rose-600 via-amber-600 to-purple-900',
    coverCardId: 'red-eyes-black-dragon',
    badgeText: 'ANIME SEASON 2-3 • 40+ CARDS'
  },
  {
    id: 'MGD',
    code: 'DM-ORICHALCOS',
    name: 'Pharaoh Gods & Orichalcos',
    subtitle: 'Tam Thần Ai Cập & Phong Ấn Orichalcos',
    description: 'Chứa Tam Thần (Slifer, Obelisk, Ra), Phong Ấn Orichalcos, 3 Rồng Huyền Thoại (Timaeus, Critias, Hermos), Toon World & Relinquished!',
    price: 180,
    accentColor: 'from-amber-500 via-yellow-400 to-purple-950',
    coverCardId: 'slifer-the-sky-dragon',
    badgeText: 'GODS & ANIME EXCLUSIVE'
  }
]

// Bộ bài khởi đầu 20 lá chuẩn Cốt Truyện Yugi Muto (Duelist Kingdom)
export const STARTER_DECK_IDS: string[] = [
  'dark-magician',
  'summoned-skull',
  'gaia-the-fierce-knight',
  'curse-of-dragon',
  'celtic-guardian',
  'celtic-guardian',
  'winged-dragon-guardian-of-the-fortress-1',
  'feral-imp',
  'beaver-warrior',
  'giant-soldier-of-stone',
  'mystical-elf',
  'kuriboh',
  'catapult-turtle',
  'pot-of-greed',
  'monster-reborn',
  'swords-of-revealing-light',
  'polymerization',
  'horn-of-the-unicorn',
  'spellbinding-circle',
  'magical-hats'
]

// Số lượng thẻ bài có sẵn trong Kho Bài khi mới tạo tài khoản
export const INITIAL_COLLECTION: Record<string, number> = {
  'dark-magician': 1,
  'summoned-skull': 1,
  'gaia-the-fierce-knight': 1,
  'curse-of-dragon': 1,
  'celtic-guardian': 2,
  'winged-dragon-guardian-of-the-fortress-1': 1,
  'feral-imp': 1,
  'beaver-warrior': 1,
  'giant-soldier-of-stone': 2,
  'mystical-elf': 1,
  'kuriboh': 1,
  'catapult-turtle': 1,
  'pot-of-greed': 1,
  'monster-reborn': 1,
  'swords-of-revealing-light': 1,
  'polymerization': 1,
  'horn-of-the-unicorn': 1,
  'spellbinding-circle': 1,
  'magical-hats': 1
}
