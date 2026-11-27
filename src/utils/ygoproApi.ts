// ============================================================================
// KẾT NỐI TRỰC TIẾP YGOPRODECK API V7 (src/utils/ygoproApi.ts)
// Tài liệu tham khảo: https://portal.ygoprodeck.com/api-guide/
// Cho phép tra cứu hơn 13.000 lá bài chính thức và tự động chuyển thành thẻ bài trong game
// ============================================================================

import { YugiohCard, CardCategory, MonsterAttribute, CardRarity, CardEffectType } from '../types/game'

export interface YgoproApiCard {
  id: number
  name: string
  type: string
  frameType: string
  desc: string
  atk?: number
  def?: number
  level?: number
  race: string
  attribute?: string
  archetype?: string
  card_images: {
    id: number
    image_url: string
    image_url_small: string
    image_url_cropped: string
  }[]
  card_prices?: {
    cardmarket_price: string
    tcgplayer_price: string
  }[]
}

const YGOPRO_API_BASE = 'https://db.ygoprodeck.com/api/v7/cardinfo.php'

// Tự động suy luận hiệu ứng chiến đấu trong game từ mô tả tiếng Anh của YGOPRODeck
export const inferEffectFromDesc = (apiCard: YgoproApiCard): CardEffectType => {
  const desc = (apiCard.desc || '').toLowerCase()
  const type = (apiCard.type || '').toLowerCase()

  if (type.includes('normal monster')) return 'NONE'

  if (type.includes('monster')) {
    if (desc.includes('piercing') || desc.includes('defense position monster, inflict')) return 'PIERCING_DAMAGE'
    if (desc.includes('cannot be destroyed by trap') || desc.includes('trap cards, or their effects')) return 'CANNOT_BE_DESTROYED_BY_TRAP'
    if (desc.includes('destroy 1') || desc.includes('destroy all') || desc.includes('banish 1')) return 'DESTROY_1_MONSTER_ON_SUMMON'
    if (desc.includes('draw 1') || desc.includes('draw 2')) return 'DRAW_1_ON_SUMMON'
    if (desc.includes('gain') && desc.includes('lp')) return 'HEAL_800_ON_SUMMON'
    if (desc.includes('inflict') && desc.includes('damage')) return 'BURN_500_ON_SUMMON'
    if (desc.includes('gains') && desc.includes('atk')) return 'BOOST_DARK_ATK_300'
    return 'BURN_500_ON_SUMMON'
  }

  if (type.includes('spell')) {
    if (desc.includes('destroy all monsters')) return 'DESTROY_ALL_ENEMY_MONSTERS'
    if (desc.includes('destroy all spell and trap') || desc.includes('destroy all spells and traps')) return 'DESTROY_ALL_ENEMY_BACKROW'
    if (desc.includes('draw 2')) return 'DRAW_2_CARDS'
    if (desc.includes('special summon') && desc.includes('graveyard')) return 'REVIVE_STRONGEST_MONSTER'
    if (desc.includes('1000 atk') || desc.includes('gains 1000') || desc.includes('gains 500')) return 'BOOST_ALLY_ATK_1000'
    if (desc.includes('atk') && desc.includes('equip')) return 'BOOST_ALLY_ATK_700'
    if (desc.includes('defense position')) return 'CHANGE_ENEMY_TO_DEF'
    if (desc.includes('halve') || desc.includes('loses')) return 'STEAL_OR_WEAKEN_ENEMY'
    if (desc.includes('inflict')) return 'BURN_LP_800'
    return 'HEAL_LP_1000'
  }

  // Trap Card
  if (desc.includes('destroy all') && desc.includes('attack')) return 'TRAP_DESTROY_ALL_ATTACKERS'
  if (desc.includes('inflict damage') && desc.includes('atk')) return 'TRAP_REFLECT_ATTACK_DAMAGE'
  if (desc.includes('special summon') && desc.includes('graveyard')) return 'TRAP_REVIVE_IN_ATK'
  if (desc.includes('gain lp')) return 'TRAP_NEGATE_AND_HEAL_1000'
  return 'TRAP_DESTROY_ATTACKER'
}

// Tự động tính độ hiếm dựa theo cấp độ / chỉ số ATK hoặc loại bài
export const inferRarityFromCard = (apiCard: YgoproApiCard): CardRarity => {
  if (apiCard.attribute === 'DIVINE' || (apiCard.atk && apiCard.atk >= 3200)) return 'SCR'
  if ((apiCard.atk && apiCard.atk >= 2400) || (apiCard.level && apiCard.level >= 7)) return 'UR'
  if ((apiCard.atk && apiCard.atk >= 1850) || apiCard.type.includes('Fusion') || apiCard.type.includes('Ritual')) return 'SR'
  if ((apiCard.atk && apiCard.atk >= 1500) || apiCard.type.includes('Effect')) return 'R'
  return 'N'
}

// Chuyển đổi 1 object từ YGOPRODeck API sang định dạng YugiohCard của Game
export const convertYgoproToGameCard = (
  apiCard: YgoproApiCard,
  vietnameseName?: string,
  packId: 'LOB' | 'MRD' | 'MGD' = 'LOB'
): YugiohCard => {
  const typeLower = apiCard.type.toLowerCase()
  const category: CardCategory = typeLower.includes('spell')
    ? 'SPELL'
    : typeLower.includes('trap')
    ? 'TRAP'
    : 'MONSTER'

  const slug = apiCard.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

  const imgCropped =
    apiCard.card_images?.[0]?.image_url_cropped ||
    `https://images.ygoprodeck.com/images/cards_cropped/${apiCard.id}.jpg`

  return {
    id: slug,
    ygoproId: apiCard.id,
    name: apiCard.name,
    vietnameseName: vietnameseName || apiCard.name,
    category,
    attribute: (apiCard.attribute as MonsterAttribute) || (category === 'MONSTER' ? 'DARK' : undefined),
    race: `${apiCard.race} / ${apiCard.type.replace(' Monster', '').replace(' Card', '')}`,
    level: apiCard.level || (category === 'MONSTER' ? 4 : undefined),
    atk: apiCard.atk ?? (category === 'MONSTER' ? 1500 : undefined),
    def: apiCard.def ?? (category === 'MONSTER' ? 1200 : undefined),
    rarity: inferRarityFromCard(apiCard),
    description: apiCard.desc,
    effectType: inferEffectFromDesc(apiCard),
    packId,
    artColor: category === 'MONSTER' ? 'from-amber-400 to-orange-700' : category === 'SPELL' ? 'from-emerald-400 to-teal-800' : 'from-rose-400 to-purple-800',
    imageUrl: imgCropped
  }
}

// Tìm kiếm thẻ bài trực tiếp trên YGOPRODeck API v7 theo từ khóa (fname)
export const searchYgoproCards = async (query: string, limit: number = 16): Promise<YgoproApiCard[]> => {
  if (!query.trim()) return []
  const url = `${YGOPRO_API_BASE}?fname=${encodeURIComponent(query.trim())}&num=${limit}&offset=0`
  const res = await fetch(url)
  if (!res.ok) return []
  const json = await res.json()
  return (json.data || []) as YgoproApiCard[]
}
