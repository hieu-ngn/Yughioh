// ============================================================================
// FILE CẤU HÌNH THÔNG SỐ GAME CHUẨN QUỐC TẾ (src/cfg/gameCfg.ts)
// ============================================================================

import { CardRarity } from '../types/game'

export const GAME_CFG = {
  // Điểm gốc (Máu / Life Points) mặc định chuẩn Quốc tế & Battle City: 8000 LP
  START_LP: 8000,

  // Số Gems tặng cho người chơi khi mới vào game hoặc khi bấm Reset
  START_GEMS: 800,

  // Số Gems nhận được mỗi lần bấm nút "+500 Gems Trợ Cấp Pharaoh" trong Shop
  FREE_GEM_GIFT: 500,

  // Số lá bài rút sẵn trên tay khi bắt đầu trận đấu (Chuẩn quốc tế: 5 lá, mỗi lượt rút thêm 1 lá)
  START_HAND_SIZE: 5,

  // Số ô Quái thú và số ô Phép/Bẫy mỗi bên trên sân đấu ngang 2.5D
  MAX_FIELD_SLOTS: 3,

  // Số lượng lá bài tối thiểu và tối đa trong Bộ Bài (Deck)
  DECK_MIN_CARDS: 15,
  DECK_MAX_CARDS: 40,

  // Số lượng bản sao tối đa của 1 lá bài được phép cho vào Bộ Bài
  MAX_COPIES_PER_CARD: 3,

  // Số lá bài nhận được trong 1 gói Booster Pack
  CARDS_PER_PACK: 5
}

// Chi phí Gems để Chế Tạo (Craft) 1 lá bài theo từng độ hiếm
export const CRAFT_COST: Record<CardRarity, number> = {
  N: 40,    // Common (Thường)
  R: 80,    // Rare (Hiếm)
  SR: 160,  // Super Rare (Siêu Hiếm)
  UR: 300,  // Ultra Rare (Cực Hiếm)
  SCR: 500  // Secret Rare / SSR (Thần Thánh)
}
