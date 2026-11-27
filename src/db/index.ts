// ============================================================================
// ĐIỂM GOM DỮ LIỆU CHUNG (src/db/index.ts)
// Tự động kết hợp Quái thú + Phép + Bẫy + Gói bài + Boss AI để xuất ra cho toàn game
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

// Danh sách tất cả 39 thẻ bài trong game
export const ALL_CARDS: YugiohCard[] = [
  ...MONSTER_CARDS,
  ...SPELL_CARDS,
  ...TRAP_CARDS
]

// Tra cứu nhanh thẻ bài theo ID (VD: CARD_MAP['blue-eyes-white-dragon'])
export const CARD_MAP: Record<string, YugiohCard> = Object.fromEntries(
  ALL_CARDS.map(card => [card.id, card])
)
