export type CardCategory = 'MONSTER' | 'SPELL' | 'TRAP'

export type MonsterAttribute = 'LIGHT' | 'DARK' | 'EARTH' | 'WATER' | 'FIRE' | 'WIND' | 'DIVINE'

export type CardRarity = 'N' | 'R' | 'SR' | 'UR' | 'SCR'

export type SpellTrapSubType = 'NORMAL' | 'CONTINUOUS' | 'QUICK_PLAY' | 'EQUIP' | 'COUNTER'

export type CardEffectType =
  // Monster effects (On Summon or Passive)
  | 'NONE'
  | 'DESTROY_1_MONSTER_ON_SUMMON'
  | 'BOOST_DARK_ATK_300'
  | 'DRAW_1_ON_SUMMON'
  | 'HEAL_800_ON_SUMMON'
  | 'BURN_500_ON_SUMMON'
  | 'PIERCING_DAMAGE'
  | 'CANNOT_BE_DESTROYED_BY_TRAP'
  // Spell effects
  | 'DESTROY_ALL_ENEMY_MONSTERS' // Raigeki / Dark Hole style
  | 'DESTROY_ALL_ENEMY_BACKROW'  // Harpie's Feather Duster
  | 'DRAW_2_CARDS'               // Pot of Greed
  | 'REVIVE_STRONGEST_MONSTER'   // Monster Reborn
  | 'BOOST_ALLY_ATK_700'         // Horn of the Unicorn / Axe of Despair
  | 'BOOST_ALLY_ATK_1000'        // Megamorph / United We Stand
  | 'HEAL_LP_1000'               // Dian Keto
  | 'BURN_LP_800'                // Hinotama / Ookazi
  | 'CHANGE_ENEMY_TO_DEF'        // Book of Moon / Enemy Controller
  | 'STEAL_OR_WEAKEN_ENEMY'      // Shrink / Shadow Spell
  // Trap effects (Triggered on Opponent Attack or Summon)
  | 'TRAP_DESTROY_ALL_ATTACKERS' // Mirror Force
  | 'TRAP_REFLECT_ATTACK_DAMAGE' // Magic Cylinder
  | 'TRAP_DESTROY_ATTACKER'      // Sakuretsu Armor
  | 'TRAP_DESTROY_SUMMONED_1500' // Trap Hole / Bottomless Trap Hole
  | 'TRAP_NEGATE_AND_HEAL_1000'  // Draining Shield
  | 'TRAP_REDUCE_ATK_800_LOCK'   // Shadow Spell
  | 'TRAP_REVIVE_IN_ATK'         // Call of the Haunted

export interface YugiohCard {
  id: string
  ygoproId?: number
  name: string
  vietnameseName: string
  category: CardCategory
  attribute?: MonsterAttribute
  race: string // Dragon, Spellcaster, Warrior, Fiend, Normal Spell, etc.
  level?: number
  atk?: number
  def?: number
  rarity: CardRarity
  subType?: SpellTrapSubType
  description: string
  effectType: CardEffectType
  effectValue?: number
  packId: 'LOB' | 'MRD' | 'MGD'
  artColor: string // Fallback / glow gradient color
  imageUrl: string
}

export interface BoosterPack {
  id: 'LOB' | 'MRD' | 'MGD'
  code: string
  name: string
  subtitle: string
  description: string
  price: number
  accentColor: string
  coverCardId: string
  badgeText: string
}

export interface FieldMonster {
  instanceId: string
  card: YugiohCard
  position: 'ATK' | 'DEF'
  faceDown: boolean
  currentAtk: number
  currentDef: number
  hasAttackedThisTurn: boolean
  justSummonedThisTurn: boolean
  positionChangedThisTurn: boolean
}

export interface FieldSpellTrap {
  instanceId: string
  card: YugiohCard
  faceDown: boolean
  setTurn: number
}

export type DuelPhase = 'DRAW' | 'MAIN1' | 'BATTLE' | 'END'

export type DuelFieldId =
  | 'MEADOW'      // Thảo nguyên xanh Domino (như ảnh mẫu)
  | 'FOREST'      // Rừng rậm Đảo Vương Quốc Bài Thủ (+200 ATK Insect/Beast/Plant)
  | 'OCEAN'       // Đại dương Mako Tsunami (+200 ATK WATER/Aqua/Fish)
  | 'ALCATRAZ'    // Đỉnh tháp đấu Battle City (+200 ATK Machine/Dragon)
  | 'ORICHALCOS'  // Vòng tròn Phong Ấn Orichalcos (+500 ATK toàn bộ quái thú)
  | 'EGYPT'       // Đền thờ Hoàng cung Đá vàng Ai Cập (+300 ATK Spellcaster/Divine)

export interface OpponentAIProfile {
  id: string
  name: string
  title: string
  avatarEmoji: string
  accent: string
  difficulty: 'Dễ' | 'Trung Bình' | 'Khó' | 'Huyền Thoại'
  rewardGems: number
  rewardCardId?: string
  rewardItem?: string
  fieldId?: DuelFieldId
  quoteStart: string
  quoteWin: string
  quoteLose: string
  signatureCardId: string
  deckCardIds: string[]
}

export interface StoryStage {
  stageNumber: number
  id: string
  chapterId: 'CH1_DOMINO' | 'CH2_KINGDOM' | 'CH3_BATTLE_CITY' | 'CH4_ORICHALCOS' | 'CH5_EGYPT'
  chapterTitle: string
  title: string
  locationName: string
  fieldId: DuelFieldId
  mapCoords: { x: number; y: number }
  storyIntro: string
  dialogueBefore: { speaker: string; avatar: string; line: string }[]
  opponent: OpponentAIProfile
}

export interface DuelLogEntry {
  id: string
  turn: number
  actor: 'PLAYER' | 'AI' | 'SYSTEM'
  text: string
  type: 'info' | 'summon' | 'attack' | 'spell' | 'trap' | 'damage' | 'win'
}
