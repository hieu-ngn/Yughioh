// ============================================================================
// FILE LƯU TRỮ DỮ LIỆU NGƯỜI CHƠI (src/utils/storage.ts)
// Tự động lưu và tải Gems, Số trận thắng, Kho bài và Bộ bài từ LocalStorage
// ============================================================================

import { GAME_CFG } from '../cfg/gameCfg'
import { INITIAL_COLLECTION, STARTER_DECK_IDS } from '../db'

export const STORAGE_KEYS = {
  GEMS: 'ygo_nexus_gems_v1',
  WINS: 'ygo_nexus_wins_v1',
  COLLECTION: 'ygo_nexus_collection_v1',
  DECK: 'ygo_nexus_deck_v1',
  CLEARED_STAGES: 'ygo_nexus_story_stages_v1'
}

export const loadSavedClearedStages = (): number[] => {
  const saved = localStorage.getItem(STORAGE_KEYS.CLEARED_STAGES)
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch {
      return []
    }
  }
  return []
}

export const loadSavedGems = (): number => {
  const saved = localStorage.getItem(STORAGE_KEYS.GEMS)
  return saved ? parseInt(saved, 10) : GAME_CFG.START_GEMS
}

export const loadSavedWins = (): number => {
  const saved = localStorage.getItem(STORAGE_KEYS.WINS)
  return saved ? parseInt(saved, 10) : 0
}

export const loadSavedCollection = (): Record<string, number> => {
  const saved = localStorage.getItem(STORAGE_KEYS.COLLECTION)
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch {
      return INITIAL_COLLECTION
    }
  }
  return INITIAL_COLLECTION
}

export const loadSavedDeck = (): string[] => {
  const saved = localStorage.getItem(STORAGE_KEYS.DECK)
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch {
      return STARTER_DECK_IDS
    }
  }
  return STARTER_DECK_IDS
}
