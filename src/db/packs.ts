// ============================================================================
// DỮ LIỆU GÓI BÀI SHOP & BỘ BÀI MẶC ĐỊNH (src/db/packs.ts)
// Muốn đổi giá gói bài hoặc thay đổi những lá bài tặng sẵn khi mới chơi, sửa ở đây!
// ============================================================================

import { BoosterPack } from '../types/game'

export const BOOSTER_PACKS: BoosterPack[] = [
  {
    id: 'LOB',
    code: 'LOB-EN',
    name: 'Legend of Blue-Eyes',
    subtitle: 'Huyền Thoại Rồng Trắng Mắt Xanh',
    description: 'Chứa các quái thú kinh điển của Kaiba và Yugi như Rồng Trắng Mắt Xanh, Phù Thủy Áo Đen, Exodia và bài phép cổ đại.',
    price: 100,
    accentColor: 'from-blue-600 via-cyan-500 to-indigo-800',
    coverCardId: 'blue-eyes-white-dragon',
    badgeText: 'CLASSIC DRAGON & MAGE'
  },
  {
    id: 'MRD',
    code: 'MRD-EN',
    name: 'Metal Raiders & Traps',
    subtitle: 'Binh Đoàn Thép & Cạm Bẫy',
    description: 'Tập trung vào những lá bài Bẫy lật kèo mạnh nhất (Mirror Force, Magic Cylinder), Rồng Đen Mắt Đỏ và chiến binh hạng nặng.',
    price: 120,
    accentColor: 'from-rose-600 via-amber-600 to-purple-900',
    coverCardId: 'red-eyes-black-dragon',
    badgeText: 'COUNTER & HEAVY WARRIOR'
  },
  {
    id: 'MGD',
    code: 'MGD-EN',
    name: 'Millennium Gods & Chaos',
    subtitle: 'Thần Ai Cập & Hỗn Mang',
    description: 'Gói bài tối thượng chứa các Thần Ai Cập, Black Luster Soldier, Dark Magician Girl và các quái thú Hiệu ứng hủy diệt.',
    price: 180,
    accentColor: 'from-amber-500 via-yellow-400 to-purple-950',
    coverCardId: 'slifer-the-sky-dragon',
    badgeText: 'GODS & CHAOS EDITION'
  }
]

// Bộ bài khởi đầu 20 lá tặng sẵn cho người chơi mới
export const STARTER_DECK_IDS: string[] = [
  'dark-magician',
  'summoned-skull',
  'curse-of-dragon',
  'la-jinn',
  'la-jinn',
  '7-colored-fish',
  'celtic-guardian',
  'celtic-guardian',
  'giant-soldier-of-stone',
  'mystical-elf',
  'flame-swordsman',
  'kuriboh',
  'pot-of-greed',
  'monster-reborn',
  'horn-of-the-unicorn',
  'dian-keto',
  'ookazi',
  'sakuretsu-armor',
  'sakuretsu-armor',
  'draining-shield'
]

// Số lượng thẻ bài có sẵn trong Kho Bài khi mới tạo tài khoản
export const INITIAL_COLLECTION: Record<string, number> = {
  'dark-magician': 1,
  'summoned-skull': 1,
  'curse-of-dragon': 1,
  'la-jinn': 2,
  '7-colored-fish': 2,
  'celtic-guardian': 2,
  'giant-soldier-of-stone': 2,
  'mystical-elf': 1,
  'flame-swordsman': 1,
  'kuriboh': 1,
  'pot-of-greed': 1,
  'monster-reborn': 1,
  'horn-of-the-unicorn': 1,
  'dian-keto': 2,
  'ookazi': 2,
  'sakuretsu-armor': 2,
  'draining-shield': 1
}
