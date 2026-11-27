// ============================================================================
// SCRIPT ĐỒNG BỘ THẺ BÀI CỐT TRUYỆN CHÍNH YU-GI-OH! DUEL MONSTERS TỪ YGOPRODECK API
// Chạy lệnh: node scripts/sync-ygopro.mjs
// Tự động gọi https://db.ygoprodeck.com/api/v7/cardinfo.php để lấy đúng ID, ATK, DEF,
// Level, Attribute, Race, Ảnh Cropped và xuất ra src/db/monsters.ts, spells.ts, traps.ts
// ============================================================================

import fs from 'node:fs'
import path from 'node:path'

// Danh sách 85+ lá bài biểu tượng trong cốt truyện chính Yu-Gi-Oh! Duel Monsters Anime
// (Theo sát Yu-Gi-Oh! Duel Monsters Wiki: Yugi, Kaiba, Joey, Pegasus, Mai, Weevil, Mako, Bakura, Marik, Dartz/Orichalcos)
const ANIME_MAIN_STORY_CARDS = [
  // --- 1. YUGI MUTO & PHARAOH ATEM (Duelist Kingdom -> Battle City -> Orichalcos -> Egypt) ---
  { name: 'Dark Magician', vn: 'Phù Thủy Áo Đen', pack: 'LOB', rarity: 'UR', effect: 'NONE' },
  { name: 'Dark Magician Girl', vn: 'Nữ Phù Thủy Áo Đen', pack: 'MGD', rarity: 'UR', effect: 'BOOST_DARK_ATK_300' },
  { name: 'Summoned Skull', vn: 'Ác Ma Triệu Hồi', pack: 'LOB', rarity: 'SR', effect: 'NONE' },
  { name: 'Black Luster Soldier', vn: 'Chiến Binh Hỗn Mang BLS', pack: 'MGD', rarity: 'SCR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'Magician of Black Chaos', vn: 'Pháp Sư Hỗn Mang Đen', pack: 'MGD', rarity: 'SCR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'Dark Paladin', vn: 'Siêu Ma Đạo Kiếm Sĩ Dark Paladin', pack: 'MGD', rarity: 'SCR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'Buster Blader', vn: 'Kiếm Sĩ Diệt Rồng Buster', pack: 'MRD', rarity: 'UR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'Gaia The Fierce Knight', vn: 'Kỵ Sĩ Gaia Ác Liệt', pack: 'LOB', rarity: 'SR', effect: 'PIERCING_DAMAGE' },
  { name: 'Gaia the Dragon Champion', vn: 'Long Kỵ Sĩ Gaia', pack: 'LOB', rarity: 'UR', effect: 'PIERCING_DAMAGE' },
  { name: 'Curse of Dragon', vn: 'Rồng Nguyền Rủa', pack: 'LOB', rarity: 'R', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Celtic Guardian', vn: 'Kiếm Sĩ Tinh Linh Celtic', pack: 'LOB', rarity: 'N', effect: 'NONE' },
  { name: 'Mystical Elf', vn: 'Tinh Linh Ánh Sáng', pack: 'LOB', rarity: 'R', effect: 'HEAL_800_ON_SUMMON' },
  { name: 'Giant Soldier of Stone', vn: 'Chiến Binh Đá Khổng Lồ', pack: 'LOB', rarity: 'N', effect: 'NONE' },
  { name: 'Kuriboh', vn: 'Cầu Lông Kuriboh', pack: 'LOB', rarity: 'R', effect: 'DRAW_1_ON_SUMMON' },
  { name: 'Winged Dragon, Guardian of the Fortress #1', vn: 'Rồng Hộ Thành #1', pack: 'LOB', rarity: 'N', effect: 'NONE' },
  { name: 'Feral Imp', vn: 'Tiểu Quỷ Sừng Điện', pack: 'LOB', rarity: 'N', effect: 'NONE' },
  { name: 'Beaver Warrior', vn: 'Chiến Binh Hải Ly Louise', pack: 'LOB', rarity: 'N', effect: 'NONE' },
  { name: 'Mammoth Graveyard', vn: 'Hóa Thạch Voi Ma Mút', pack: 'LOB', rarity: 'N', effect: 'NONE' },
  { name: 'Catapult Turtle', vn: 'Rùa Máy Bắn Đá', pack: 'MRD', rarity: 'R', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Chimera the Flying Mythical Beast', vn: 'Thần Thú Chimera Bay', pack: 'MRD', rarity: 'SR', effect: 'DRAW_1_ON_SUMMON' },
  { name: 'Gazelle the King of Mythical Beasts', vn: 'Vua Thú Gazelle', pack: 'MRD', rarity: 'N', effect: 'NONE' },
  { name: 'Berfomet', vn: 'Ác Ma Có Cánh Berfomet', pack: 'MRD', rarity: 'R', effect: 'DRAW_1_ON_SUMMON' },
  { name: "Queen's Knight", vn: 'Nữ Hoàng Kỵ Sĩ', pack: 'MGD', rarity: 'R', effect: 'NONE' },
  { name: "King's Knight", vn: 'Quốc Vương Kỵ Sĩ', pack: 'MGD', rarity: 'SR', effect: 'DRAW_1_ON_SUMMON' },
  { name: "Jack's Knight", vn: 'Hoàng Tử Kỵ Sĩ', pack: 'MGD', rarity: 'R', effect: 'NONE' },
  { name: 'Valkyrion the Magna Warrior', vn: 'Chiến Binh Từ Trường Valkyrion', pack: 'MGD', rarity: 'UR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'Alpha The Magnet Warrior', vn: 'Chiến Binh Nam Châm Alpha', pack: 'MGD', rarity: 'N', effect: 'NONE' },
  { name: 'Beta The Magnet Warrior', vn: 'Chiến Binh Nam Châm Beta', pack: 'MGD', rarity: 'N', effect: 'NONE' },
  { name: 'Gamma The Magnet Warrior', vn: 'Chiến Binh Nam Châm Gamma', pack: 'MGD', rarity: 'N', effect: 'NONE' },
  { name: 'Breaker the Magical Warrior', vn: 'Kiếm Sĩ Ma Thuật Breaker', pack: 'MGD', rarity: 'UR', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Skilled Dark Magician', vn: 'Hắc Pháp Sư Tinh Thông', pack: 'MGD', rarity: 'SR', effect: 'DRAW_1_ON_SUMMON' },
  { name: 'Exodia the Forbidden One', vn: 'Vị Thần Sức Mạnh Exodia', pack: 'LOB', rarity: 'SCR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },

  // --- 2. SETO KAIBA (Duelist Kingdom -> Battle City -> Virtual World -> DOMA) ---
  { name: 'Blue-Eyes White Dragon', vn: 'Rồng Trắng Mắt Xanh', pack: 'LOB', rarity: 'UR', effect: 'NONE' },
  { name: 'Blue-Eyes Ultimate Dragon', vn: 'Rồng Trắng Mắt Xanh 3 Đầu', pack: 'LOB', rarity: 'SCR', effect: 'PIERCING_DAMAGE' },
  { name: 'Dragon Master Knight', vn: 'Long Kỵ Sĩ Tối Thượng (ATK 5000)', pack: 'MGD', rarity: 'SCR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'XYZ-Dragon Cannon', vn: 'Đại Bác Rồng Hợp Thể XYZ', pack: 'MGD', rarity: 'UR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'X-Head Cannon', vn: 'Chiến Cơ Đại Bác X', pack: 'MGD', rarity: 'R', effect: 'NONE' },
  { name: 'Y-Dragon Head', vn: 'Đầu Rồng Cơ Khí Y', pack: 'MGD', rarity: 'R', effect: 'HEAL_800_ON_SUMMON' },
  { name: 'Z-Metal Tank', vn: 'Chiến Xa Thép Z', pack: 'MGD', rarity: 'R', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Vorse Raider', vn: 'Quỷ Chiến Binh Vorse', pack: 'LOB', rarity: 'SR', effect: 'NONE' },
  { name: 'La Jinn the Mystical Genie of the Lamp', vn: 'Thần Đèn Huyền Bí La Jinn', pack: 'LOB', rarity: 'N', effect: 'NONE' },
  { name: 'Battle Ox', vn: 'Ngưu Ma Chiến Sĩ', pack: 'LOB', rarity: 'N', effect: 'PIERCING_DAMAGE' },
  { name: 'Ryu-Kishin Powered', vn: 'Ác Quỷ Ryu-Kishin Cường Hóa', pack: 'LOB', rarity: 'N', effect: 'NONE' },
  { name: 'Saggi the Dark Clown', vn: 'Tên Hề Bóng Tối Saggi', pack: 'LOB', rarity: 'N', effect: 'NONE' },
  { name: 'Swordstalker', vn: 'Kiếm Sĩ Phục Hận', pack: 'LOB', rarity: 'R', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Judge Man', vn: 'Thẩm Phán Quan', pack: 'LOB', rarity: 'R', effect: 'NONE' },
  { name: 'Kaiser Sea Horse', vn: 'Hải Mã Hoàng Đế', pack: 'MGD', rarity: 'SR', effect: 'DRAW_1_ON_SUMMON' },
  { name: 'Lord of D.', vn: 'Chúa Tể Loài Rồng', pack: 'LOB', rarity: 'SR', effect: 'CANNOT_BE_DESTROYED_BY_TRAP' },
  { name: 'Blade Knight', vn: 'Hiệp Sĩ Song Kiếm', pack: 'MGD', rarity: 'SR', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Spear Dragon', vn: 'Rồng Mũi Giáo Xuyên Phá', pack: 'MGD', rarity: 'SR', effect: 'PIERCING_DAMAGE' },

  // --- 3. JOEY WHEELER / KATSUYA JONOUCHI ---
  { name: 'Red-Eyes Black Dragon', vn: 'Rồng Đen Mắt Đỏ', pack: 'MRD', rarity: 'UR', effect: 'NONE' },
  { name: 'Black Skull Dragon', vn: 'Rồng Đen Ác Ma (Fusion)', pack: 'MRD', rarity: 'SCR', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Thousand Dragon', vn: 'Rồng Ngàn Năm', pack: 'MRD', rarity: 'UR', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Flame Swordsman', vn: 'Kiếm Sĩ Lửa Huyền Thoại', pack: 'MRD', rarity: 'R', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Jinzo', vn: 'Người Máy Tâm Linh Jinzo', pack: 'MRD', rarity: 'UR', effect: 'CANNOT_BE_DESTROYED_BY_TRAP' },
  { name: 'Gilford the Lightning', vn: 'Kiếm Thánh Sấm Sét Gilford', pack: 'MGD', rarity: 'UR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'Gearfried the Iron Knight', vn: 'Thiết Kỵ Sĩ Gearfried', pack: 'MRD', rarity: 'SR', effect: 'NONE' },
  { name: 'Time Wizard', vn: 'Phù Thủy Thời Gian', pack: 'MRD', rarity: 'SR', effect: 'HEAL_800_ON_SUMMON' },
  { name: 'Baby Dragon', vn: 'Rồng Con Đáng Yêu', pack: 'LOB', rarity: 'R', effect: 'DRAW_1_ON_SUMMON' },
  { name: 'Panther Warrior', vn: 'Chiến Binh Báo Đen', pack: 'MRD', rarity: 'SR', effect: 'NONE' },
  { name: 'Rocket Warrior', vn: 'Chiến Binh Tên Lửa', pack: 'MRD', rarity: 'R', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Alligator\'s Sword', vn: 'Kiếm Sĩ Cá Sấu', pack: 'MRD', rarity: 'N', effect: 'NONE' },
  { name: 'Axe Raider', vn: 'Chiến Binh Rìu Bạc', pack: 'MRD', rarity: 'N', effect: 'NONE' },

  // --- 4. MAXIMILLION PEGASUS, MAI VALENTINE, WEEVIL, MAKO, BAKURA, MARIK & TAM THẦN ---
  { name: 'Relinquished', vn: 'Ác Ma Bắt Hồn Relinquished', pack: 'MGD', rarity: 'UR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'Thousand-Eyes Restrict', vn: 'Tà Thần Ngàn Mắt (Pegasus)', pack: 'MGD', rarity: 'SCR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'Blue-Eyes Toon Dragon', vn: 'Rồng Trắng Hoạt Hình Toon', pack: 'MGD', rarity: 'UR', effect: 'PIERCING_DAMAGE' },
  { name: 'Toon Summoned Skull', vn: 'Ác Ma Hoạt Hình Toon', pack: 'MGD', rarity: 'SR', effect: 'PIERCING_DAMAGE' },
  { name: 'Toon Mermaid', vn: 'Nàng Tiên Cá Hoạt Hình Toon', pack: 'MGD', rarity: 'R', effect: 'DRAW_1_ON_SUMMON' },
  { name: 'Harpie Lady Sisters', vn: 'Ba Chị Em Harpie (Mai Valentine)', pack: 'MRD', rarity: 'SR', effect: 'BURN_500_ON_SUMMON' },
  { name: "Harpie's Pet Dragon", vn: 'Rồng Thú Cưng Harpie', pack: 'MRD', rarity: 'UR', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Amazoness Swords Woman', vn: 'Nữ Kiếm Sĩ Amazoness', pack: 'MRD', rarity: 'R', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Insect Queen', vn: 'Nữ Hoàng Côn Trùng (Weevil)', pack: 'MRD', rarity: 'UR', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Perfectly Ultimate Great Moth', vn: 'Bướm Khổng Lồ Tối Thượng', pack: 'MRD', rarity: 'SCR', effect: 'PIERCING_DAMAGE' },
  { name: 'The Legendary Fisherman', vn: 'Ngư Phủ Huyền Thoại (Mako)', pack: 'MRD', rarity: 'SR', effect: 'CANNOT_BE_DESTROYED_BY_TRAP' },
  { name: 'Fortress Whale', vn: 'Cá Voi Pháo Đài', pack: 'MRD', rarity: 'SR', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Barrel Dragon', vn: 'Rồng Súng Liên Thanh (Bandit Keith)', pack: 'MRD', rarity: 'UR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'Dark Necrofear', vn: 'Ác Linh Bóng Tối Necrofear (Bakura)', pack: 'MGD', rarity: 'UR', effect: 'DESTROY_1_MONSTER_ON_SUMMON' },
  { name: 'Lava Golem', vn: 'Quái Vật Dung Nham Lava Golem (Marik)', pack: 'MGD', rarity: 'UR', effect: 'BURN_500_ON_SUMMON' },
  { name: 'Gemini Elf', vn: 'Song Tử Tinh Linh', pack: 'MRD', rarity: 'SR', effect: 'NONE' },
  { name: 'Slifer the Sky Dragon', vn: 'Thần Rồng Osiris (Slifer)', pack: 'MGD', rarity: 'SCR', effect: 'DESTROY_1_MONSTER_ON_SUMMON', fallbackAtk: 3500, fallbackDef: 3000 },
  { name: 'Obelisk the Tormentor', vn: 'Cự Thần Binh Obelisk', pack: 'MGD', rarity: 'SCR', effect: 'CANNOT_BE_DESTROYED_BY_TRAP', fallbackAtk: 4000, fallbackDef: 4000 },
  { name: 'The Winged Dragon of Ra', vn: 'Bất Tử Điểu Thần Mặt Trời Ra', pack: 'MGD', rarity: 'SCR', effect: 'PIERCING_DAMAGE', fallbackAtk: 3800, fallbackDef: 3500 },

  // --- 5. SPELL CARDS TRONG ANIME YU-GI-OH! DUEL MONSTERS ---
  { name: 'The Seal of Orichalcos', vn: 'Phong Ấn Orichalcos (Anime DOMA)', pack: 'MGD', rarity: 'SCR', effect: 'BOOST_ALLY_ATK_1000' },
  { name: 'The Eye of Timaeus', vn: 'Con Mắt Huyền Thoại Timaeus', pack: 'MGD', rarity: 'UR', effect: 'BOOST_ALLY_ATK_1000' },
  { name: 'The Fang of Critias', vn: 'Nanh Rồng Huyền Thoại Critias', pack: 'MGD', rarity: 'UR', effect: 'DESTROY_ALL_ENEMY_MONSTERS' },
  { name: 'The Claw of Hermos', vn: 'Vuốt Rồng Huyền Thoại Hermos', pack: 'MGD', rarity: 'UR', effect: 'BOOST_ALLY_ATK_1000' },
  { name: 'Toon World', vn: 'Thế Giới Hoạt Hình Toon World', pack: 'MGD', rarity: 'UR', effect: 'HEAL_LP_1000' },
  { name: 'Polymerization', vn: 'Phép Dung Hợp (Polymerization)', pack: 'LOB', rarity: 'SR', effect: 'BOOST_ALLY_ATK_1000' },
  { name: 'Monster Reborn', vn: 'Hồi Sinh Quái Thú', pack: 'LOB', rarity: 'UR', effect: 'REVIVE_STRONGEST_MONSTER' },
  { name: 'Pot of Greed', vn: 'Chiếc Bình Tham Lam', pack: 'LOB', rarity: 'SR', effect: 'DRAW_2_CARDS' },
  { name: 'Graceful Charity', vn: 'Sự Từ Bi Của Thiên Thần', pack: 'MGD', rarity: 'SR', effect: 'DRAW_2_CARDS' },
  { name: 'Card of Sanctity', vn: 'Lá Bài Thiên Thần (Anime Draw)', pack: 'MGD', rarity: 'UR', effect: 'DRAW_2_CARDS' },
  { name: 'Raigeki', vn: 'Thiên Lôi Vũ (Raigeki)', pack: 'LOB', rarity: 'UR', effect: 'DESTROY_ALL_ENEMY_MONSTERS' },
  { name: 'Dark Hole', vn: 'Hố Đen Tử Thần', pack: 'LOB', rarity: 'SR', effect: 'DESTROY_ALL_ENEMY_MONSTERS' },
  { name: "Harpie's Feather Duster", vn: 'Chổi Lông Vũ Harpie', pack: 'MRD', rarity: 'UR', effect: 'DESTROY_ALL_ENEMY_BACKROW' },
  { name: 'Mystical Space Typhoon', vn: 'Bão Không Gian Huyền Bí (MST)', pack: 'MRD', rarity: 'SR', effect: 'DESTROY_ALL_ENEMY_BACKROW' },
  { name: 'Swords of Revealing Light', vn: 'Kiếm Ánh Sáng Phong Ấn', pack: 'LOB', rarity: 'SR', effect: 'CHANGE_ENEMY_TO_DEF' },
  { name: 'Change of Heart', vn: 'Trái Tim Thay Đổi', pack: 'MRD', rarity: 'UR', effect: 'STEAL_OR_WEAKEN_ENEMY' },
  { name: 'Enemy Controller', vn: 'Tay Cầm Điều Khiển (Kaiba E-Con)', pack: 'MGD', rarity: 'SR', effect: 'CHANGE_ENEMY_TO_DEF' },
  { name: 'Shrink', vn: 'Phép Thu Nhỏ (Kaiba)', pack: 'MGD', rarity: 'SR', effect: 'STEAL_OR_WEAKEN_ENEMY' },
  { name: 'Multiply', vn: 'Phân Thân Kuriboh (Multiply)', pack: 'LOB', rarity: 'R', effect: 'HEAL_LP_1000' },
  { name: 'Thousand Knives', vn: 'Ngàn Đao Hắc Ám (Dark Magician)', pack: 'LOB', rarity: 'SR', effect: 'DESTROY_ALL_ENEMY_MONSTERS' },
  { name: 'Dark Magic Attack', vn: 'Hắc Ma Đạo Bộc Phá', pack: 'MGD', rarity: 'UR', effect: 'DESTROY_ALL_ENEMY_BACKROW' },
  { name: 'Burst Stream of Destruction', vn: ' Bạch Long Hủy Diệt Quang', pack: 'LOB', rarity: 'UR', effect: 'DESTROY_ALL_ENEMY_MONSTERS' },
  { name: 'Kunai with Chain', vn: 'Phi Tiêu Xích Sắt (Joey)', pack: 'MRD', rarity: 'R', effect: 'BOOST_ALLY_ATK_700' },
  { name: 'Horn of the Unicorn', vn: 'Sừng Kỳ Lân Độc Giác', pack: 'MRD', rarity: 'R', effect: 'BOOST_ALLY_ATK_700' },
  { name: 'Axe of Despair', vn: 'Rìu Tuyệt Vọng', pack: 'MRD', rarity: 'SR', effect: 'BOOST_ALLY_ATK_1000' },
  { name: 'Dian Keto the Cure Master', vn: 'Thần Y Dian Keto', pack: 'LOB', rarity: 'N', effect: 'HEAL_LP_1000' },
  { name: 'Ookazi', vn: 'Bão Lửa Ookazi', pack: 'LOB', rarity: 'N', effect: 'BURN_LP_800' },

  // --- 6. TRAP CARDS TRONG ANIME YU-GI-OH! DUEL MONSTERS ---
  { name: 'Mirror Force', vn: 'Lồng Kính Phản Đòn (Mirror Force)', pack: 'MRD', rarity: 'UR', effect: 'TRAP_DESTROY_ALL_ATTACKERS' },
  { name: 'Magic Cylinder', vn: 'Ống Trụ Ma Thuật', pack: 'MGD', rarity: 'UR', effect: 'TRAP_REFLECT_ATTACK_DAMAGE' },
  { name: 'magical hats', vn: 'Chiếc Mũ Ma Thuật (Yugi)', pack: 'LOB', rarity: 'SR', effect: 'TRAP_NEGATE_AND_HEAL_1000' },
  { name: 'Spellbinding Circle', vn: 'Vòng Tròn Lục Giác Phong Ấn', pack: 'LOB', rarity: 'SR', effect: 'TRAP_DESTROY_ATTACKER' },
  { name: 'Crush Card Virus', vn: 'Virus Hủy Diệt Thẻ Bài (Kaiba)', pack: 'MGD', rarity: 'SCR', effect: 'TRAP_DESTROY_ALL_ATTACKERS' },
  { name: 'Ring of Destruction', vn: 'Vòng Nhẫn Hủy Diệt (Kaiba)', pack: 'MGD', rarity: 'UR', effect: 'TRAP_REFLECT_ATTACK_DAMAGE' },
  { name: 'Call of the Haunted', vn: 'Tiếng Gọi Từ Mộ Cổ', pack: 'MGD', rarity: 'SR', effect: 'TRAP_REVIVE_IN_ATK' },
  { name: 'Graverobber', vn: 'Kẻ Trộm Mộ (Joey Wheeler)', pack: 'MRD', rarity: 'SR', effect: 'TRAP_REVIVE_IN_ATK' },
  { name: 'Kunai with Chain', vn: 'Phi Tiêu Xích Sắt', pack: 'MRD', rarity: 'R', effect: 'TRAP_DESTROY_ATTACKER', skipIfDuplicate: true },
  { name: 'Sakuretsu Armor', vn: 'Giáp Nổ Sakuretsu', pack: 'MRD', rarity: 'R', effect: 'TRAP_DESTROY_ATTACKER' },
  { name: 'Draining Shield', vn: 'Khiên Hấp Thụ Năng Lượng', pack: 'MRD', rarity: 'R', effect: 'TRAP_NEGATE_AND_HEAL_1000' },
  { name: 'Trap Hole', vn: 'Hố Bẫy Tử Thần', pack: 'LOB', rarity: 'R', effect: 'TRAP_DESTROY_ATTACKER' },
  { name: 'Seven Tools of the Bandit', vn: 'Bảy Món Đồ Đạo Tặc', pack: 'MRD', rarity: 'R', effect: 'TRAP_NEGATE_AND_HEAL_1000' }
]

const slugify = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

async function main() {
  const uniqueEntries = ANIME_MAIN_STORY_CARDS.filter(c => !c.skipIfDuplicate)
  const namesParam = uniqueEntries.map(c => c.name).join('|')
  const url = `https://db.ygoprodeck.com/api/v7/cardinfo.php?name=${encodeURIComponent(namesParam)}`

  console.log(`Đang tải ${uniqueEntries.length} lá bài cốt truyện chính từ YGOPRODeck API v7...`)
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`YGOPRODeck API trả về lỗi: ${res.status}`)
  }
  const json = await res.json()
  const apiCards = json.data || []

  // Map by lowercase name
  const apiMap = new Map()
  for (const item of apiCards) {
    apiMap.set(item.name.toLowerCase(), item)
  }

  const monsters = []
  const spells = []
  const traps = []

  for (const entry of uniqueEntries) {
    const api = apiMap.get(entry.name.toLowerCase())
    if (!api) {
      console.warn(`⚠️ Không tìm thấy trên API: ${entry.name}`)
      continue
    }

    const typeLower = api.type.toLowerCase()
    const category = typeLower.includes('spell')
      ? 'SPELL'
      : typeLower.includes('trap')
      ? 'TRAP'
      : 'MONSTER'

    const ygoproId = api.card_images?.[0]?.id || api.id
    const imageUrl =
      api.card_images?.[0]?.image_url_cropped ||
      `https://images.ygoprodeck.com/images/cards_cropped/${ygoproId}.jpg`

    const cardObj = {
      id: slugify(api.name),
      ygoproId,
      name: api.name,
      vietnameseName: entry.vn,
      category,
      ...(category === 'MONSTER'
        ? {
            attribute: api.attribute || 'DARK',
            race: `${api.race} / ${api.type.replace(' Monster', '')}`,
            level: api.level || 4,
            atk: api.atk > 0 ? api.atk : entry.fallbackAtk || 1500,
            def: api.def >= 0 ? api.def : entry.fallbackDef || 1200
          }
        : {
            race: `${api.race} ${category === 'SPELL' ? 'Spell' : 'Trap'}`
          }),
      rarity: entry.rarity,
      description: api.desc.replace(/\r?\n/g, ' '),
      effectType: entry.effect,
      packId: entry.pack,
      artColor:
        category === 'MONSTER'
          ? 'from-amber-400 to-orange-700'
          : category === 'SPELL'
          ? 'from-emerald-400 to-teal-800'
          : 'from-rose-400 to-purple-800',
      imageUrl
    }

    if (category === 'MONSTER') monsters.push(cardObj)
    else if (category === 'SPELL') spells.push(cardObj)
    else traps.push(cardObj)
  }

  console.log(`✅ Đã đồng bộ từ YGOPRODeck API: ${monsters.length} Quái thú, ${spells.length} Phép, ${traps.length} Bẫy (Tổng: ${monsters.length + spells.length + traps.length} lá bài Anime)!`)

  const dbDir = path.resolve('src/db')

  const monstersContent = `// ============================================================================
// KHO DỮ LIỆU QUÁI THÚ CỐT TRUYỆN CHÍNH YU-GI-OH! DUEL MONSTERS (src/db/monsters.ts)
// Đồng bộ trực tiếp từ YGOPRODeck API v7 (https://db.ygoprodeck.com/api/v7/cardinfo.php)
// Tổng số: ${monsters.length} Quái Thú biểu tượng của Yugi, Kaiba, Joey, Pegasus, Mai, Weevil, Mako, Bakura, Marik
// ============================================================================

import { YugiohCard } from '../types/game'

export const imgUrl = (id: number) => \`https://images.ygoprodeck.com/images/cards_cropped/\${id}.jpg\`

export const MONSTER_CARDS: YugiohCard[] = ${JSON.stringify(monsters, null, 2)}
`

  const spellsContent = `// ============================================================================
// KHO DỮ LIỆU BÀI PHÉP CỐT TRUYỆN CHÍNH YU-GI-OH! DUEL MONSTERS (src/db/spells.ts)
// Đồng bộ trực tiếp từ YGOPRODeck API v7 (https://db.ygoprodeck.com/api/v7/cardinfo.php)
// Bao gồm cả Phong Ấn Orichalcos, Con Mắt Timaeus, Nanh Critias, Vuốt Hermos, Toon World...
// ============================================================================

import { YugiohCard } from '../types/game'

export const SPELL_CARDS: YugiohCard[] = ${JSON.stringify(spells, null, 2)}
`

  const trapsContent = `// ============================================================================
// KHO DỮ LIỆU BÀI BẪY CỐT TRUYỆN CHÍNH YU-GI-OH! DUEL MONSTERS (src/db/traps.ts)
// Đồng bộ trực tiếp từ YGOPRODeck API v7 (https://db.ygoprodeck.com/api/v7/cardinfo.php)
// Bao gồm Mirror Force, Magic Cylinder, Magical Hats, Spellbinding Circle, Crush Card Virus...
// ============================================================================

import { YugiohCard } from '../types/game'

export const TRAP_CARDS: YugiohCard[] = ${JSON.stringify(traps, null, 2)}
`

  fs.writeFileSync(path.join(dbDir, 'monsters.ts'), monstersContent, 'utf8')
  fs.writeFileSync(path.join(dbDir, 'spells.ts'), spellsContent, 'utf8')
  fs.writeFileSync(path.join(dbDir, 'traps.ts'), trapsContent, 'utf8')
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
