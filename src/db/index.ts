// ============================================================================
// ĐIỂM GOM DỮ LIỆU CHUNG (src/db/index.ts)
// Tự động kết hợp 121 lá bài Cốt Truyện Chính Anime + Các lá bài người chơi tải thêm
// trực tiếp từ YGOPRODeck API v7 (lưu trong LocalStorage)
// ============================================================================

import { YugiohCard } from '../types/game'
import { MONSTER_CARDS } from './monsters'
import { SPELL_CARDS } from './spells'
import { TRAP_CARDS } from './traps'

export { MONSTER_CARDS } from './monsters'
export { SPELL_CARDS } from './spells'
export { TRAP_CARDS } from './traps'
export { BOOSTER_PACKS, STARTER_DECK_IDS, INITIAL_COLLECTION } from './packs'
export { AI_OPPONENTS } from './bots'
export { STORY_STAGES } from './story'
export { FUSION_RECIPES } from './fusions'
export { DUEL_FIELDS } from './fields'

const CUSTOM_API_CARDS_KEY = 'ygo_nexus_custom_ygopro_cards_v1'

export const loadCustomApiCards = (): YugiohCard[] => {
  if (typeof window === 'undefined') return []
  const saved = localStorage.getItem(CUSTOM_API_CARDS_KEY)
  if (!saved) return []
  try {
    return JSON.parse(saved)
  } catch {
    return []
  }
}

// Danh sách tất cả thẻ bài trong game (121 lá Anime gốc + thẻ bài nhập từ YGOPRODeck API)
export const ALL_CARDS: YugiohCard[] = [
  ...MONSTER_CARDS,
  ...SPELL_CARDS,
  ...TRAP_CARDS,
  ...loadCustomApiCards()
]

// Tra cứu nhanh thẻ bài theo ID (VD: CARD_MAP['blue-eyes-white-dragon'])
export const CARD_MAP: Record<string, YugiohCard> = Object.fromEntries(
  ALL_CARDS.map(card => [card.id, card])
)

// Đăng ký thêm 1 thẻ bài mới tải từ YGOPRODeck API vào hệ thống runtime & LocalStorage
export const registerYgoproCard = (newCard: YugiohCard) => {
  if (!CARD_MAP[newCard.id]) {
    ALL_CARDS.unshift(newCard)
  }
  CARD_MAP[newCard.id] = newCard

  if (typeof window !== 'undefined') {
    const existing = loadCustomApiCards().filter(c => c.id !== newCard.id)
    localStorage.setItem(CUSTOM_API_CARDS_KEY, JSON.stringify([newCard, ...existing]))
  }
}
