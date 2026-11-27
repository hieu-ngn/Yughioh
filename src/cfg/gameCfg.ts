// ============================================================================
// FILE CẤU HÌNH THÔNG SỐ GAME (src/cfg/gameCfg.ts)
// Bạn có thể chỉnh sửa trực tiếp các con số dưới đây để thay đổi luật chơi!
// ============================================================================

import { CardRarity } from '../types/game'

export const GAME_CFG = {
  // Điểm gốc (Máu / Life Points) khi bắt đầu trận đấu (Mặc định Speed Duel: 4000, Classic: 8000)
  START_LP: 4000,

  // Số Gems tặng cho người chơi khi mới vào game hoặc khi bấm Reset
  START_GEMS: 600,

  // Số Gems nhận được mỗi lần bấm nút "+500 Gems Trợ Cấp Pharaoh" trong Shop
  FREE_GEM_GIFT: 500,

  // Số lá bài rút sẵn trên tay khi bắt đầu trận đấu
  START_HAND_SIZE: 4,

  // Số ô Quái thú và số ô Phép/Bẫy trên sân (Chuẩn Speed Duel: 3 ô)
  MAX_FIELD_SLOTS: 3,

  // Số lượng lá bài tối thiểu và tối đa trong Bộ Bài (Deck)
  DECK_MIN_CARDS: 15,
  DECK_MAX_CARDS: 30,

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
  SCR: 500  // Secret Rare (Bí Mật Thần Thánh)
}
