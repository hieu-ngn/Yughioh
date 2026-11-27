// ============================================================================
// LOGIC LUẬT CHƠI & HIỆU ỨNG BÀI (src/pages/duel/duelLogic.ts)
// Nơi chứa các hàm trộn bài, sinh ID và tính toán số lượng vật hiến tế (Tribute)
// ============================================================================

import { YugiohCard } from '../../types/game'

export const shuffleCards = (cards: YugiohCard[]): YugiohCard[] => {
  const arr = [...cards]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

let uidCounter = 1
export const nextInstanceId = (prefix: string) => `${prefix}-${Date.now()}-${uidCounter++}`

// Tính số quái thú cần hiến tế dựa theo Level của quái thú
export const getRequiredTributes = (level: number = 4): number => {
  if (level >= 7) return 2
  if (level >= 5) return 1
  return 0
}

// Kiểm tra xem 1 lá bài Bẫy có phải là Bẫy Tự Động Phản Đòn khi đối phương tấn công hay không
export const isAttackResponseTrap = (card: YugiohCard): boolean => {
  if (card.category !== 'TRAP') return false
  return [
    'TRAP_DESTROY_ALL_ATTACKERS',
    'TRAP_REFLECT_ATTACK_DAMAGE',
    'TRAP_DESTROY_ATTACKER',
    'TRAP_NEGATE_AND_HEAL_1000'
  ].includes(card.effectType)
}
