// ============================================================================
// CỐT TRUYỆN ANIME YU-GI-OH! 3 CHƯƠNG - 8 ẢI CHIẾN DỊCH (src/db/story.ts)
// Theo sát hành trình của Yugi từ Đảo Vương Quốc Bài Thủ -> Battle City -> Ai Cập
// Đánh thắng mỗi ải sẽ nhận được Gems + TẶNG THẺ BÀI ĐẶC TRƯNG CỦA BOSS ĐÓ!
// ============================================================================

import { StoryStage } from '../types/game'

export const STORY_STAGES: StoryStage[] = [
  // ==================== CHƯƠNG 1: ĐẢO VƯƠNG QUỐC BÀI THỦ (DUELIST KINGDOM) ====================
  {
    stageNumber: 1,
    id: 'stage-1-joey',
    chapterId: 'DUELIST_KINGDOM',
    chapterTitle: 'Chương 1: Đảo Vương Quốc Bài Thủ',
    title: 'Ải 1: Trận Tập Huấn Cùng Joey',
    locationName: 'Trường Trung Học Domino',
    storyIntro: 'Trước khi lên tàu ra Đảo Vương Quốc Bài Thủ để cứu linh hồn Ông Nội Solomon, Joey Wheeler muốn đấu tập với bạn một trận để thử nghiệm bộ bài Chiến Binh Lửa!',
    dialogueBefore: [
      {
        speaker: 'Joey Wheeler',
        avatar: '👦🏼',
        line: 'Này bạn hiền! Tớ vừa kiếm được lá bài Kiếm Sĩ Lửa và Phù Thủy Thời Gian cực xịn!'
      },
      {
        speaker: 'Yugi Muto (Bạn)',
        avatar: '👑',
        line: 'Được lắm Joey! Hãy cùng đấu một trận hết mình trước khi lên đường đến Đảo Pegasus nhé!'
      }
    ],
    opponent: {
      id: 'story-joey',
      name: 'Joey Wheeler',
      title: 'Bạn Thân Nhiệt Huyết • Chiến Binh Lửa',
      avatarEmoji: '👦🏼',
      accent: 'from-orange-400 to-amber-500',
      difficulty: 'Dễ',
      rewardGems: 150,
      rewardCardId: 'flame-swordsman',
      quoteStart: 'Xem tuyệt chiêu Kiếm Sĩ Lửa và Rồng Con của tớ đây!',
      quoteWin: 'Haha! Tớ đã tiến bộ vượt bậc rồi thấy chưa!',
      quoteLose: 'Chà, cậu giỏi thật! Tặng cậu lá Kiếm Sĩ Lửa này để cùng tiến vào Đảo Bài Thủ nhé!',
      signatureCardId: 'flame-swordsman',
      deckCardIds: [
        'flame-swordsman',
        'flame-swordsman',
        'baby-dragon',
        'baby-dragon',
        'time-wizard',
        'celtic-guardian',
        'celtic-guardian',
        'axe-raider',
        'giant-soldier-of-stone',
        'horn-of-the-unicorn',
        'dian-keto-the-cure-master',
        'ookazi',
        'sakuretsu-armor'
      ]
    }
  },
  {
    stageNumber: 2,
    id: 'stage-2-weevil',
    chapterId: 'DUELIST_KINGDOM',
    chapterTitle: 'Chương 1: Đảo Vương Quốc Bài Thủ',
    title: 'Ải 2: Kẻ Ném Bài Exodia Xuống Biển',
    locationName: 'Rừng Rậm Đảo Vương Quốc Bài Thủ',
    storyIntro: 'Trên boong tàu, tên côn trùng Weevil Underwood đã lén ném các mảnh Vị Thần Sức Mạnh Exodia của bạn xuống biển! Giờ là lúc bắt hắn trả giá ngay tại khu rừng đầu tiên của hòn đảo!',
    dialogueBefore: [
      {
        speaker: 'Weevil Underwood',
        avatar: '🪲',
        line: 'Hehehe! Không còn Exodia thì ngươi làm sao chống lại bầy quái thú và cạm bẫy trong rừng của ta?!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Weevil! Kẻ coi thường những lá bài như ngươi sẽ bị chính Trái Tim Của Những Lá Bài trừng phạt!'
      }
    ],
    opponent: {
      id: 'story-weevil',
      name: 'Weevil Underwood',
      title: 'Quán Quân Khu Vực • Bẫy Rừng Rậm',
      avatarEmoji: '🪲',
      accent: 'from-lime-500 to-emerald-600',
      difficulty: 'Dễ',
      rewardGems: 180,
      rewardCardId: 'pot-of-greed',
      quoteStart: 'Hehehe! Bước vào lưới bẫy Sakuretsu của ta đi!',
      quoteWin: 'Hahaha! Ngươi cũng chỉ có thế thôi sao?!',
      quoteLose: 'Áaaa! Sao ngươi có thể phá hết bẫy của ta chứ?!',
      signatureCardId: 'insect-queen',
      deckCardIds: [
        'insect-queen',
        'perfectly-ultimate-great-moth',
        'curse-of-dragon',
        'gemini-elf',
        'celtic-guardian',
        'giant-soldier-of-stone',
        'kuriboh',
        'pot-of-greed',
        'horn-of-the-unicorn',
        'ookazi',
        'dian-keto-the-cure-master',
        'sakuretsu-armor',
        'sakuretsu-armor',
        'draining-shield'
      ]
    }
  },
  {
    stageNumber: 3,
    id: 'stage-3-pegasus',
    chapterId: 'DUELIST_KINGDOM',
    chapterTitle: 'Chương 1: Đảo Vương Quốc Bài Thủ',
    title: 'Ải 3: Lâu Đài Pegasus & Con Mắt Ngàn Năm',
    locationName: 'Đại Sảnh Lâu Đài Pegasus',
    storyIntro: 'Bạn đã thu thập đủ 10 Sao Chip để tiến vào Lâu Đài của Maximillion Pegasus — cha đẻ của trò chơi Duel Monsters và là người nắm giữ Con Mắt Ngàn Năm đang giam giữ linh hồn Ông Nội!',
    dialogueBefore: [
      {
        speaker: 'Maximillion Pegasus',
        avatar: '🧐',
        line: 'Oh Yugi-boy! Với Con Mắt Ngàn Năm và Ác Ma Bắt Hồn Relinquished, ta có thể đọc thấu mọi suy nghĩ của ngươi!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Pegasus! Ta nhất định sẽ đánh bại ngươi và giải cứu linh hồn Ông Nội cùng anh em nhà Kaiba!'
      }
    ],
    opponent: {
      id: 'story-pegasus',
      name: 'Maximillion Pegasus',
      title: 'Chủ Nhân Con Mắt Ngàn Năm',
      avatarEmoji: '🧐',
      accent: 'from-purple-500 to-pink-500',
      difficulty: 'Trung Bình',
      rewardGems: 250,
      rewardCardId: 'relinquished',
      quoteStart: 'Hãy xem Ác Ma Bắt Hồn Relinquished nuốt chửng quái thú của ngươi đây, Yugi-boy!',
      quoteWin: 'Hahaha! Không ai thoát khỏi cái nhìn của Con Mắt Ngàn Năm!',
      quoteLose: 'Không thể nào... Ngươi đã đánh bại cả Con Mắt Ngàn Năm của ta sao, Yugi-boy?!',
      signatureCardId: 'relinquished',
      deckCardIds: [
        'thousand-eyes-restrict',
        'relinquished',
        'relinquished',
        'blue-eyes-toon-dragon',
        'toon-summoned-skull',
        'toon-mermaid',
        'gemini-elf',
        'toon-world',
        'pot-of-greed',
        'monster-reborn',
        'graceful-charity',
        'magic-cylinder',
        'mirror-force',
        'spellbinding-circle'
      ]
    }
  },

  // ==================== CHƯƠNG 2: GIẢI ĐẤU THÀNH PHỐ BATTLE CITY ====================
  {
    stageNumber: 4,
    id: 'stage-4-bandit-keith',
    chapterId: 'BATTLE_CITY',
    chapterTitle: 'Chương 2: Giải Đấu Battle City',
    title: 'Ải 4: Thợ Săn Bài Hiếm & Binh Đoàn Máy',
    locationName: 'Quảng Trường Thành Phố Domino',
    storyIntro: 'Seto Kaiba tổ chức giải đấu Battle City với luật Bài Độc Cược (người thắng nhận lá bài quý nhất của kẻ thua). Những Thợ Săn Bài Hiếm Ghouls đã điều khiển Bandit Keith chặn đường bạn!',
    dialogueBefore: [
      {
        speaker: 'Bandit Keith (Ghouls)',
        avatar: '🕶️',
        line: 'Giao nộp Trò Chơi Ngàn Năm và lá bài Phù Thủy Áo Đen của ngươi cho tổ chức Ghouls ngay!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Bài không phải là công cụ để các ngươi cướp bóc! Tiến lên nào!'
      }
    ],
    opponent: {
      id: 'story-keith',
      name: 'Bandit Keith',
      title: 'Cỗ Máy Săn Bài Hiếm Ghouls',
      avatarEmoji: '🕶️',
      accent: 'from-slate-600 to-rose-600',
      difficulty: 'Trung Bình',
      rewardGems: 260,
      rewardCardId: 'jinzo',
      quoteStart: 'Binh đoàn Người Máy Jinzo và Cyber Dragon sẽ nghiền nát ngươi!',
      quoteWin: 'Hahaha! Bộ bài của ngươi giờ thuộc về tổ chức Ghouls!',
      quoteLose: 'Cỗ máy Jinzo bất khả chiến bại của ta lại nổ tung sao?!',
      signatureCardId: 'barrel-dragon',
      deckCardIds: [
        'barrel-dragon',
        'jinzo',
        'x-head-cannon',
        'y-dragon-head',
        'z-metal-tank',
        'vorse-raider',
        'la-jinn-the-mystical-genie-of-the-lamp',
        'axe-of-despair',
        'pot-of-greed',
        'ookazi',
        'enemy-controller',
        'seven-tools-of-the-bandit',
        'call-of-the-haunted',
        'mirror-force'
      ]
    }
  },
  {
    stageNumber: 5,
    id: 'stage-5-kaiba',
    chapterId: 'BATTLE_CITY',
    chapterTitle: 'Chương 2: Giải Đấu Battle City',
    title: 'Ải 5: Đại Chiến Bán Kết - Seto Kaiba!',
    locationName: 'Đỉnh Tháp Đấu Alcatraz',
    storyIntro: 'Trận bán kết kinh điển trên đỉnh Tháp Alcatraz! Seto Kaiba triệu hồi đội quân Rồng Trắng Mắt Xanh và Cự Thần Binh Obelisk để quyết phân thắng bại với định mệnh ngàn năm của bạn!',
    dialogueBefore: [
      {
        speaker: 'Seto Kaiba',
        avatar: '🐉',
        line: 'Yugi! Hôm nay trên đỉnh tháp này, Rồng Trắng Mắt Xanh và Obelisk của ta sẽ chôn vùi quá khứ của ngươi!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Kaiba! Niềm kiêu hãnh của ngươi rất mạnh, nhưng Phù Thủy Áo Đen và Kiếm Sĩ Diệt Rồng của ta sẽ không lùi bước!'
      }
    ],
    opponent: {
      id: 'story-kaiba',
      name: 'Seto Kaiba',
      title: 'Chủ Tịch KaibaCorp • Bạo Chúa Rồng Trắng',
      avatarEmoji: '🐉',
      accent: 'from-sky-400 to-blue-600',
      difficulty: 'Khó',
      rewardGems: 350,
      rewardCardId: 'blue-eyes-white-dragon',
      quoteStart: 'Hãy quỳ gối trước uy quyền của Rồng Trắng Mắt Xanh và Obelisk!',
      quoteWin: 'Hahahaha! Ta mới chính là Vua Trò Chơi đích thực!',
      quoteLose: 'Không thể tin được... Cầm lấy lá Rồng Trắng này và đánh bại tên Marik cho ta, Yugi!',
      signatureCardId: 'blue-eyes-white-dragon',
      deckCardIds: [
        'obelisk-the-tormentor',
        'blue-eyes-white-dragon',
        'blue-eyes-white-dragon',
        'xyz-dragon-cannon',
        'vorse-raider',
        'kaiser-sea-horse',
        'blade-knight',
        'la-jinn-the-mystical-genie-of-the-lamp',
        'pot-of-greed',
        'monster-reborn',
        'enemy-controller',
        'shrink',
        'burst-stream-of-destruction',
        'crush-card-virus',
        'ring-of-destruction',
        'call-of-the-haunted'
      ]
    }
  },
  {
    stageNumber: 6,
    id: 'stage-6-marik',
    chapterId: 'BATTLE_CITY',
    chapterTitle: 'Chương 2: Giải Đấu Battle City',
    title: 'Ải 6: Chung Kết Battle City - Yami Marik!',
    locationName: 'Đấu Trường Bóng Tối Alcatraz',
    storyIntro: 'Trận chung kết sinh tử trong Trò Chơi Bóng Tối! Yami Marik nắm giữ Quyền Trượng Ngàn Năm và Bất Tử Điểu Thần Mặt Trời Ra đang muốn nhấn chìm thế giới vào bóng tối!',
    dialogueBefore: [
      {
        speaker: 'Yami Marik',
        avatar: '🔱',
        line: 'Hahaha! Hãy nhìn Bất Tử Điểu Thần Mặt Trời Ra thiêu rụi linh hồn và điểm gốc của ngươi đi Pharaoh!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Ánh sáng của tình bạn sẽ xua tan bóng tối của ngươi, Marik! Giáng lâm đi, Thần Rồng Osiris!'
      }
    ],
    opponent: {
      id: 'story-marik',
      name: 'Yami Marik',
      title: 'Thủ Lĩnh Ghouls • Thần Mặt Trời Ra',
      avatarEmoji: '🔱',
      accent: 'from-amber-500 to-rose-600',
      difficulty: 'Khó',
      rewardGems: 450,
      rewardCardId: 'the-winged-dragon-of-ra',
      quoteStart: 'Hỡi Bất Tử Điểu Thần Mặt Trời Ra, hãy thiêu rụi tất cả!',
      quoteWin: 'Bóng tối Ngàn Năm đã thuộc về ta!',
      quoteLose: 'Áaaa! Bóng tối của ta đang tan biến... Nhận lấy lá bài Thần Mặt Trời Ra này đi Pharaoh!',
      signatureCardId: 'the-winged-dragon-of-ra',
      deckCardIds: [
        'the-winged-dragon-of-ra',
        'relinquished',
        'jinzo',
        'summoned-skull',
        'breaker-the-magical-warrior',
        'vorse-raider',
        'gemini-elf',
        'raigeki',
        'monster-reborn',
        'pot-of-greed',
        'axe-of-despair',
        'magic-cylinder',
        'mirror-force',
        'call-of-the-haunted'
      ]
    }
  },

  // ==================== CHƯƠNG 3: KÝ ỨC PHARAOH & NGHI LỄ NGÀN NĂM ====================
  {
    stageNumber: 7,
    id: 'stage-7-kaiba-ultimate',
    chapterId: 'PHARAOH_MEMORIES',
    chapterTitle: 'Chương 3: Ký Ức Pharaoh Ai Cập',
    title: 'Ải 7: Rồng Trắng 3 Đầu Tối Thượng',
    locationName: 'Đền Thờ Đá Ngàn Năm Ai Cập',
    storyIntro: 'Bước vào thế giới ký ức Ai Cập cổ đại 3000 năm trước! Đại Tư Tế Seto triệu hồi quái thú mạnh nhất lịch sử Yu-Gi-Oh! H5: Rồng Trắng Mắt Xanh 3 Đầu (ATK 4500)!',
    dialogueBefore: [
      {
        speaker: 'Đại Tư Tế Seto',
        avatar: '⚡',
        line: 'Thưa Pharaoh! Hãy chứng minh ngài có đủ sức mạnh vượt qua Rồng Trắng Mắt Xanh 3 Đầu (ATK 4500) của thần!'
      },
      {
        speaker: 'Pharaoh Atem (Bạn)',
        avatar: '👑',
        line: 'Seto! Hãy dùng toàn bộ sức mạnh của ngươi để tấn công ta!'
      }
    ],
    opponent: {
      id: 'story-priest-seto',
      name: 'Đại Tư Tế Seto',
      title: 'Rồng Trắng 3 Đầu • ATK 4500',
      avatarEmoji: '⚡',
      accent: 'from-cyan-400 to-indigo-600',
      difficulty: 'Huyền Thoại',
      rewardGems: 500,
      rewardCardId: 'blue-eyes-ultimate-dragon',
      quoteStart: 'Chiêm ngưỡng sức công 4500 ATK của Blue-Eyes Ultimate Dragon!',
      quoteWin: 'Không một ai có thể vượt qua Rồng Trắng 3 Đầu!',
      quoteLose: 'Ngài thực sự là vị Pharaoh vĩ đại nhất! Xin dâng hiến Rồng Trắng 3 Đầu cho ngài!',
      signatureCardId: 'blue-eyes-ultimate-dragon',
      deckCardIds: [
        'dragon-master-knight',
        'blue-eyes-ultimate-dragon',
        'blue-eyes-white-dragon',
        'blue-eyes-white-dragon',
        'obelisk-the-tormentor',
        'kaiser-sea-horse',
        'spear-dragon',
        'vorse-raider',
        'raigeki',
        'harpie-s-feather-duster',
        'monster-reborn',
        'pot-of-greed',
        'axe-of-despair',
        'shrink',
        'mirror-force',
        'magic-cylinder'
      ]
    }
  },
  {
    stageNumber: 8,
    id: 'stage-8-final-ceremonial',
    chapterId: 'PHARAOH_MEMORIES',
    chapterTitle: 'Chương 3: Ký Ức Pharaoh Ai Cập',
    title: 'Ải 8: Nghi Lễ Cuối Cùng - Tam Thần Ai Cập',
    locationName: 'Cổng Minh Giới Ai Cập Cổ Đại',
    storyIntro: 'Ải cuối cùng của Cốt Truyện Yu-Gi-Oh!! Để hoàn tất nghi lễ ngàn năm và bước lên ngôi vị Vua Trò Chơi tối thượng, bạn phải đánh bại bộ bài hội tụ đủ cả Tam Thần Ai Cập: Slifer, Obelisk và Ra!',
    dialogueBefore: [
      {
        speaker: 'Linh Hồn Ngàn Năm',
        avatar: '🌞',
        line: 'Khi Tam Thần Ai Cập cùng giáng lâm trên một chiến trường, chỉ có Vua Trò Chơi chân chính mới có thể giành chiến thắng!'
      },
      {
        speaker: 'Vua Trò Chơi (Bạn)',
        avatar: '👑',
        line: 'Đây là trận đấu cuối cùng của chúng ta! Tiến lên nào những người bạn đồng hành!'
      }
    ],
    opponent: {
      id: 'story-pharaoh-final',
      name: 'Pharaoh Atem • Tam Thần',
      title: 'Đỉnh Cao Vua Trò Chơi • Tam Thần Ai Cập',
      avatarEmoji: '🌞',
      accent: 'from-yellow-400 via-amber-500 to-rose-600',
      difficulty: 'Huyền Thoại',
      rewardGems: 800,
      rewardCardId: 'slifer-the-sky-dragon',
      quoteStart: 'Giáng lâm đi! Osiris, Obelisk và Thần Mặt Trời Ra!',
      quoteWin: 'Sức mạnh của Tam Thần Ai Cập là bất khả chiến bại!',
      quoteLose: 'Chúc mừng bạn! Bạn đã vượt qua cả Tam Thần Ai Cập và chính thức trở thành VUA TRÒ CHƠI!',
      signatureCardId: 'slifer-the-sky-dragon',
      deckCardIds: [
        'slifer-the-sky-dragon',
        'obelisk-the-tormentor',
        'the-winged-dragon-of-ra',
        'blue-eyes-ultimate-dragon',
        'black-luster-soldier',
        'dark-paladin',
        'dark-magician',
        'dark-magician-girl',
        'buster-blader',
        'breaker-the-magical-warrior',
        'the-seal-of-orichalcos',
        'the-eye-of-timaeus',
        'raigeki',
        'pot-of-greed',
        'monster-reborn',
        'mirror-force',
        'magic-cylinder'
      ]
    }
  }
]
