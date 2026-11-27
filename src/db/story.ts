// ============================================================================
// CỐT TRUYỆN BẢN ĐỒ THẾ GIỚI 5 CHƯƠNG PHIM YU-GI-OH! DUEL MONSTERS (src/db/story.ts)
// Mỗi ải gắn với 1 Môi Trường Sân Đấu 2.5D (MEADOW, FOREST, OCEAN, ALCATRAZ, ORICHALCOS, EGYPT)
// Đánh thắng nhận Gems + Vật Phẩm Cốt Truyện + Thẻ Bài Chủ Lực của Boss!
// ============================================================================

import { StoryStage } from '../types/game'

export const STORY_STAGES: StoryStage[] = [
  // ==================== CHƯƠNG 1: KHỞI ĐẦU DOMINO & TIỆM BÀI KAME GAME ====================
  {
    stageNumber: 1,
    id: 'stage-1-joey',
    chapterId: 'CH1_DOMINO',
    chapterTitle: 'Chương 1: Khởi Đầu Domino & Tiệm Bài Ông Nội',
    title: 'Ải 1: Tiệm Bài Ông Nội - Đấu Tập Cùng Joey',
    locationName: 'Tiệm Bài Kame Game (Domino)',
    fieldId: 'MEADOW',
    mapCoords: { x: 10, y: 70 },
    storyIntro: 'Tại tiệm bài Kame Game của Ông Nội Solomon, bạn vừa lắp xong Trò Chơi Ngàn Năm! Joey Wheeler hào hứng thách đấu với bạn để thử nghiệm bộ bài Chiến Binh & Phù Thủy Thời Gian trước khi ra Đảo Bài Thủ!',
    dialogueBefore: [
      {
        speaker: 'Joey Wheeler',
        avatar: '👦🏼',
        line: 'Này Yugi! Tớ vừa tập hợp được Kiếm Sĩ Lửa, Rồng Con và Phù Thủy Thời Gian! Đấu thử 1 ván 8000 LP nhé!'
      },
      {
        speaker: 'Yugi Muto (Bạn)',
        avatar: '👑',
        line: 'Được lắm Joey! Hãy xem sự kết hợp giữa Phù Thủy Áo Đen và Kỵ Sĩ Gaia của tớ đây!'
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
      rewardItem: '⭐ 2 Sao Chip Khởi Đầu',
      fieldId: 'MEADOW',
      quoteStart: 'Xem tuyệt chiêu Kiếm Sĩ Lửa và Rồng Ngàn Năm của tớ đây!',
      quoteWin: 'Haha! Tớ đã tiến bộ vượt bậc rồi thấy chưa!',
      quoteLose: 'Chà, cậu giỏi thật! Tặng cậu lá Kiếm Sĩ Lửa này để cùng lên tàu ra Đảo Bài Thủ nhé!',
      signatureCardId: 'flame-swordsman',
      deckCardIds: [
        'flame-swordsman',
        'flame-swordsman',
        'thousand-dragon',
        'baby-dragon',
        'baby-dragon',
        'time-wizard',
        'celtic-guardian',
        'axe-raider',
        'alligator-s-sword',
        'giant-soldier-of-stone',
        'polymerization',
        'horn-of-the-unicorn',
        'dian-keto-the-cure-master',
        'ookazi',
        'sakuretsu-armor'
      ]
    }
  },

  // ==================== CHƯƠNG 2: ĐẢO VƯƠNG QUỐC BÀI THỦ (DUELIST KINGDOM) ====================
  {
    stageNumber: 2,
    id: 'stage-2-weevil',
    chapterId: 'CH2_KINGDOM',
    chapterTitle: 'Chương 2: Đảo Vương Quốc Bài Thủ (Duelist Kingdom)',
    title: 'Ải 2: Khu Rừng Côn Trùng - Trừng Phạt Weevil!',
    locationName: 'Rừng Rậm Đảo Vương Quốc Bài Thủ',
    fieldId: 'FOREST',
    mapCoords: { x: 24, y: 42 },
    storyIntro: 'Trên boong tàu ra đảo, tên Weevil Underwood đã lén ném 5 lá bài Exodia của bạn xuống biển! Giờ hắn dụ bạn vào Khu Rừng Rậm (+200 ATK cho Côn Trùng) để phục kích!',
    dialogueBefore: [
      {
        speaker: 'Weevil Underwood',
        avatar: '🪲',
        line: 'Hehehe! Không còn Exodia, lại đấu trên Sân Rừng Rậm tăng sức mạnh cho Nữ Hoàng Côn Trùng của ta thì ngươi thua chắc rồi!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Weevil! Kẻ chà đạp lên tâm huyết của bài thủ khác sẽ bị chính Trái Tim Của Những Lá Bài nghiền nát!'
      }
    ],
    opponent: {
      id: 'story-weevil',
      name: 'Weevil Underwood',
      title: 'Quán Quân Côn Trùng • Rừng Rậm',
      avatarEmoji: '🪲',
      accent: 'from-lime-500 to-emerald-600',
      difficulty: 'Dễ',
      rewardGems: 180,
      rewardCardId: 'insect-queen',
      rewardItem: '⭐ 4 Sao Chip Rừng Rậm',
      fieldId: 'FOREST',
      quoteStart: 'Hehehe! Nữ Hoàng Côn Trùng và Bướm Tối Thượng sẽ nuốt chửng ngươi!',
      quoteWin: 'Hahaha! Ngươi cũng chỉ có thế thôi sao?!',
      quoteLose: 'Áaaa! Sao ngươi có thể đốt cháy cả khu rừng côn trùng của ta chứ?!',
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
        'trap-hole',
        'draining-shield'
      ]
    }
  },
  {
    stageNumber: 3,
    id: 'stage-3-mako',
    chapterId: 'CH2_KINGDOM',
    chapterTitle: 'Chương 2: Đảo Vương Quốc Bài Thủ (Duelist Kingdom)',
    title: 'Ải 3: Thủy Chiến Đại Dương - Mako Tsunami & Mai',
    locationName: 'Vịnh Biển Đại Dương Đảo Bài Thủ',
    fieldId: 'OCEAN',
    mapCoords: { x: 36, y: 74 },
    storyIntro: 'Tiến ra vùng vịnh biển xanh của hòn đảo, Ngư Phủ Huyền Thoại Mako Tsunami và Mai Valentine thách đấu bạn trên Sân Đại Dương Umi (+200 ATK cho Thủy Quái)!',
    dialogueBefore: [
      {
        speaker: 'Mako Tsunami',
        avatar: '🌊',
        line: 'Trên mặt biển Đại Dương này, Cá Voi Pháo Đài và Ngư Phủ Huyền Thoại của ta là chúa tể!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Dù là biển sâu hay bầu trời, Ác Ma Triệu Hồi và sấm sét của ta sẽ phá tan màn nước!'
      }
    ],
    opponent: {
      id: 'story-mako',
      name: 'Mako Tsunami & Mai',
      title: 'Ngư Phủ Đại Dương & Nữ Hoàng Harpie',
      avatarEmoji: '🌊',
      accent: 'from-sky-400 to-blue-700',
      difficulty: 'Trung Bình',
      rewardGems: 220,
      rewardCardId: 'the-legendary-fisherman',
      rewardItem: '⭐ Đủ 10 Sao Chip Vào Lâu Đài',
      fieldId: 'OCEAN',
      quoteStart: 'Sóng thần Đại Dương và Cá Voi Pháo Đài, nhấn chìm đối thủ!',
      quoteWin: 'Biển cả không bao giờ tha thứ cho kẻ yếu!',
      quoteLose: 'Một trận đấu sảng khoái như sóng biển! Hãy cầm lấy Sao Chip của ta và tiến vào Lâu Đài đi Yugi!',
      signatureCardId: 'the-legendary-fisherman',
      deckCardIds: [
        'fortress-whale',
        'the-legendary-fisherman',
        'harpie-s-pet-dragon',
        'harpie-lady-sisters',
        'amazoness-swords-woman',
        'la-jinn-the-mystical-genie-of-the-lamp',
        'battle-ox',
        'pot-of-greed',
        'harpie-s-feather-duster',
        'horn-of-the-unicorn',
        'mirror-force',
        'sakuretsu-armor',
        'draining-shield'
      ]
    }
  },
  {
    stageNumber: 4,
    id: 'stage-4-pegasus',
    chapterId: 'CH2_KINGDOM',
    chapterTitle: 'Chương 2: Đảo Vương Quốc Bài Thủ (Duelist Kingdom)',
    title: 'Ải 4: Chung Kết Lâu Đài - Pegasus & Con Mắt Ngàn Năm',
    locationName: 'Đại Sảnh Lâu Đài Pegasus',
    fieldId: 'EGYPT',
    mapCoords: { x: 48, y: 26 },
    storyIntro: 'Thu thập đủ 10 Sao Chip, bạn bước vào tòa tháp tối cao đối mặt Maximillion Pegasus! Với Con Mắt Ngàn Năm, Thế Giới Hoạt Hình Toon World và Tà Thần Ngàn Mắt, hắn muốn giam giữ cả linh hồn bạn!',
    dialogueBefore: [
      {
        speaker: 'Maximillion Pegasus',
        avatar: '🧐',
        line: 'Oh Yugi-boy! Thế Giới Hoạt Hình Toon World và Ác Ma Bắt Hồn Relinquished của ta đã nhìn thấu toàn bộ lá bài của ngươi!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Pegasus! Bằng sự đồng tâm hợp lực giữa hai linh hồn, ta sẽ đánh bại Con Mắt Ngàn Năm và giải cứu Ông Nội!'
      }
    ],
    opponent: {
      id: 'story-pegasus',
      name: 'Maximillion Pegasus',
      title: 'Cha Đẻ Bài Ma Thuật • Con Mắt Ngàn Năm',
      avatarEmoji: '🧐',
      accent: 'from-purple-500 to-pink-500',
      difficulty: 'Trung Bình',
      rewardGems: 280,
      rewardCardId: 'relinquished',
      rewardItem: '👁️ Giải Cứu Ông Nội & Con Mắt Ngàn Năm',
      fieldId: 'EGYPT',
      quoteStart: 'Hãy xem Relinquished và Rồng Trắng Hoạt Hình Toon nghiền nát ngươi đây, Yugi-boy!',
      quoteWin: 'Hahaha! Không ai thoát khỏi cái nhìn của Con Mắt Ngàn Năm!',
      quoteLose: 'Không thể nào... Ngươi đã vượt qua cả Thế Giới Hoạt Hình và Con Mắt Ngàn Năm của ta sao?!',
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

  // ==================== CHƯƠNG 3: GIẢI ĐẤU THÀNH PHỐ BATTLE CITY ====================
  {
    stageNumber: 5,
    id: 'stage-5-keith-bakura',
    chapterId: 'CH3_BATTLE_CITY',
    chapterTitle: 'Chương 3: Giải Đấu Thành Phố Battle City',
    title: 'Ải 5: Thợ Săn Bài Hiếm & Yami Bakura',
    locationName: 'Tàu Bay KaibaCorp (Battle City)',
    fieldId: 'ALCATRAZ',
    mapCoords: { x: 60, y: 65 },
    storyIntro: 'Bước vào Giải đấu Battle City trên bầu trời thành phố Domino! Bạn phải vượt qua liên minh bóng tối của Bandit Keith (Rồng Súng Liên Thanh Barrel Dragon) và Yami Bakura (Ác Linh Dark Necrofear)!',
    dialogueBefore: [
      {
        speaker: 'Yami Bakura & Keith',
        avatar: '🕶️',
        line: 'Vòng Tròn Trí Tuệ Ngàn Năm, Ác Linh Dark Necrofear và Rồng Súng Liên Thanh sẽ tước đoạt lá bài Thần của ngươi!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Ta sẽ không để bóng tối của các ngươi cản bước tiến tới Tháp Đấu Alcatraz!'
      }
    ],
    opponent: {
      id: 'story-keith',
      name: 'Bakura & Bandit Keith',
      title: 'Vòng Tròn Ngàn Năm & Rồng Súng Máy',
      avatarEmoji: '🕶️',
      accent: 'from-slate-600 to-rose-600',
      difficulty: 'Trung Bình',
      rewardGems: 300,
      rewardCardId: 'barrel-dragon',
      rewardItem: '🧭 6 Bài Định Vị (Locator Cards)',
      fieldId: 'ALCATRAZ',
      quoteStart: 'Binh đoàn Rồng Súng Liên Thanh, Jinzo và Dark Necrofear, khai hỏa!',
      quoteWin: 'Hahaha! Bộ bài của ngươi giờ thuộc về bóng tối!',
      quoteLose: 'Cỗ máy Barrel Dragon và Ác Linh Necrofear lại thất bại trước Yugi sao?!',
      signatureCardId: 'barrel-dragon',
      deckCardIds: [
        'barrel-dragon',
        'dark-necrofear',
        'jinzo',
        'x-head-cannon',
        'y-dragon-head',
        'z-metal-tank',
        'vorse-raider',
        'la-jinn-the-mystical-genie-of-the-lamp',
        'axe-of-despair',
        'pot-of-greed',
        'change-of-heart',
        'enemy-controller',
        'seven-tools-of-the-bandit',
        'call-of-the-haunted',
        'mirror-force'
      ]
    }
  },
  {
    stageNumber: 6,
    id: 'stage-6-kaiba',
    chapterId: 'CH3_BATTLE_CITY',
    chapterTitle: 'Chương 3: Giải Đấu Thành Phố Battle City',
    title: 'Ải 6: Bán Kết Đỉnh Tháp Alcatraz - Seto Kaiba!',
    locationName: 'Đỉnh Tháp Đấu Alcatraz',
    fieldId: 'ALCATRAZ',
    mapCoords: { x: 70, y: 30 },
    storyIntro: 'Trận bán kết huyền thoại trên đỉnh Tháp Đấu Alcatraz! Seto Kaiba dốc toàn lực với 3 Rồng Trắng Mắt Xanh, Đại Bác Hợp Thể XYZ và Cự Thần Binh Obelisk! Thắng trận này theo Luật Độc Cược bạn sẽ thu phục được Obelisk!',
    dialogueBefore: [
      {
        speaker: 'Seto Kaiba',
        avatar: '🐉',
        line: 'Yugi! Hôm nay trên đỉnh tháp Alcatraz này, Rồng Trắng Mắt Xanh và Cự Thần Binh Obelisk sẽ phân định ai mới là bài thủ số 1!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Đến đây đi Kaiba! Phù Thủy Áo Đen và Siêu Ma Đạo Kiếm Sĩ Dark Paladin của ta đã sẵn sàng!'
      }
    ],
    opponent: {
      id: 'story-kaiba',
      name: 'Seto Kaiba',
      title: 'Chủ Tịch KaibaCorp • Cự Thần Binh Obelisk',
      avatarEmoji: '🐉',
      accent: 'from-sky-400 to-blue-600',
      difficulty: 'Khó',
      rewardGems: 380,
      rewardCardId: 'obelisk-the-tormentor',
      rewardItem: '🟦 Thẻ Thần: Cự Thần Binh Obelisk',
      fieldId: 'ALCATRAZ',
      quoteStart: 'Hãy quỳ gối trước uy quyền của Rồng Trắng Mắt Xanh và Nắm Đấm Thần Obelisk!',
      quoteWin: 'Hahahaha! Ta mới chính là Vua Trò Chơi đích thực!',
      quoteLose: 'Không thể tin được... Cầm lấy lá bài Cự Thần Binh Obelisk này và nghiền nát tên Marik cho ta, Yugi!',
      signatureCardId: 'obelisk-the-tormentor',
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
    stageNumber: 7,
    id: 'stage-7-marik',
    chapterId: 'CH3_BATTLE_CITY',
    chapterTitle: 'Chương 3: Giải Đấu Thành Phố Battle City',
    title: 'Ải 7: Chung Kết Battle City - Yami Marik & Thần Ra!',
    locationName: 'Đấu Trường Bóng Tối Alcatraz',
    fieldId: 'EGYPT',
    mapCoords: { x: 78, y: 70 },
    storyIntro: 'Trận chung kết sinh tử của Giải đấu Battle City! Yami Marik cầm Quyền Trượng Ngàn Năm triệu hồi Quái Vật Dung Nham Lava Golem và Bất Tử Điểu Thần Mặt Trời Ra!',
    dialogueBefore: [
      {
        speaker: 'Yami Marik',
        avatar: '🔱',
        line: 'Hahaha! Bất Tử Điểu Thần Mặt Trời Ra sẽ thiêu rụi toàn bộ 8000 LP của ngươi trong Trò Chơi Bóng Tối này!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Marik! Ta sẽ dùng sức mạnh của tình bạn để đánh thức linh hồn lương thiện trong ngươi và thu phục Thần Mặt Trời Ra!'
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
      rewardItem: '🟨 Thẻ Thần: Bất Tử Điểu Thần Mặt Trời Ra',
      fieldId: 'EGYPT',
      quoteStart: 'Hỡi Bất Tử Điểu Thần Mặt Trời Ra và Lava Golem, hãy thiêu rụi tất cả!',
      quoteWin: 'Bóng tối Ngàn Năm đã thuộc về ta!',
      quoteLose: 'Áaaa! Bóng tối của ta đang tan biến... Nhận lấy lá bài Thần Mặt Trời Ra và Quyền Trượng Ngàn Năm này đi Pharaoh!',
      signatureCardId: 'the-winged-dragon-of-ra',
      deckCardIds: [
        'the-winged-dragon-of-ra',
        'lava-golem',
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

  // ==================== CHƯƠNG 4: PHONG ẤN ORICHALCOS & 3 RỒNG HUYỀN THOẠI ====================
  {
    stageNumber: 8,
    id: 'stage-8-dartz-orichalcos',
    chapterId: 'CH4_ORICHALCOS',
    chapterTitle: 'Chương 4: Phong Ấn Orichalcos & 3 Rồng Huyền Thoại',
    title: 'Ải 8: Đền Thờ Atlantis - Dartz & Phong Ấn Orichalcos',
    locationName: 'Đền Thờ Atlantis (Vòng Tròn Orichalcos)',
    fieldId: 'ORICHALCOS',
    mapCoords: { x: 86, y: 38 },
    storyIntro: 'Quốc vương cổ đại Dartz kích hoạt Vòng Tròn Phong Ấn Orichalcos (+500 ATK cho toàn bộ quái thú trên sân)! Bạn phải sử dụng sức mạnh của 3 Rồng Huyền Thoại Timaeus, Critias và Hermos để phá vỡ phong ấn!',
    dialogueBefore: [
      {
        speaker: 'Quốc Vương Dartz',
        avatar: '🟢',
        line: 'Bên trong Vòng Tròn Phong Ấn Orichalcos này, toàn bộ quái thú đều được tăng +500 ATK và kẻ thua sẽ mất linh hồn!'
      },
      {
        speaker: 'Yami Yugi (Bạn)',
        avatar: '👁️',
        line: 'Hỡi 3 Con Rồng Huyền Thoại Timaeus, Critias và Hermos! Hãy cho ta mượn sức mạnh để đập tan Phong Ấn Orichalcos!'
      }
    ],
    opponent: {
      id: 'story-dartz',
      name: 'Quốc Vương Dartz',
      title: 'Chủ Nhân Phong Ấn Orichalcos (+500 ATK)',
      avatarEmoji: '🟢',
      accent: 'from-emerald-400 to-teal-800',
      difficulty: 'Huyền Thoại',
      rewardGems: 550,
      rewardCardId: 'the-seal-of-orichalcos',
      rewardItem: '🟢 Lá Bài Phép: Phong Ấn Orichalcos',
      fieldId: 'ORICHALCOS',
      quoteStart: 'Phong Ấn Orichalcos đã khóa chặt chiến trường! Không ai thoát được!',
      quoteWin: 'Linh hồn của ngươi đã trở thành thức ăn cho Leviathan!',
      quoteLose: 'Phong Ấn Orichalcos ngàn năm của ta lại bị 3 Con Rồng Huyền Thoại chém vỡ sao?!',
      signatureCardId: 'the-seal-of-orichalcos',
      deckCardIds: [
        'dragon-master-knight',
        'blue-eyes-ultimate-dragon',
        'black-luster-soldier',
        'dark-paladin',
        'valkyrion-the-magna-warrior',
        'breaker-the-magical-warrior',
        'vorse-raider',
        'the-seal-of-orichalcos',
        'the-eye-of-timaeus',
        'the-fang-of-critias',
        'the-claw-of-hermos',
        'card-of-sanctity',
        'raigeki',
        'monster-reborn',
        'mirror-force',
        'magic-cylinder'
      ]
    }
  },

  // ==================== CHƯƠNG 5: KÝ ỨC PHARAOH & NGHI LỄ CUỐI CÙNG ====================
  {
    stageNumber: 9,
    id: 'stage-9-final-ceremonial',
    chapterId: 'CH5_EGYPT',
    chapterTitle: 'Chương 5: Ký Ức Pharaoh & Nghi Lễ Cuối Cùng',
    title: 'Ải 9: Cổng Minh Giới - Đại Chiến Tam Thần Ai Cập',
    locationName: 'Đền Thờ Đá Vàng Ai Cập Cổ Đại',
    fieldId: 'EGYPT',
    mapCoords: { x: 94, y: 62 },
    storyIntro: 'Trận đấu Nghi Lễ Cuối Cùng tại Hoàng cung Ai Cập cổ đại! Đối mặt bộ bài tối thượng hội tụ đủ cả Tam Thần Ai Cập (Slifer, Obelisk, Ra) và Rồng Trắng 3 Đầu để bước lên ngôi vị Vua Trò Chơi!',
    dialogueBefore: [
      {
        speaker: 'Pharaoh Atem (Tam Thần)',
        avatar: '🌞',
        line: 'Người bạn đồng hành của ta! Hãy đánh bại cả 3 Vị Thần Ai Cập của ta trong trận đấu Nghi Lễ Cuối Cùng này!'
      },
      {
        speaker: 'Yugi Muto (Bạn)',
        avatar: '👑',
        line: 'Atem! Đây sẽ là ván bài tuyệt vời nhất của chúng ta để khép lại hành trình Ngàn Năm!'
      }
    ],
    opponent: {
      id: 'story-pharaoh-final',
      name: 'Pharaoh Atem • Tam Thần',
      title: 'Đỉnh Cao Vua Trò Chơi • Tam Thần Ai Cập',
      avatarEmoji: '🌞',
      accent: 'from-yellow-400 via-amber-500 to-rose-600',
      difficulty: 'Huyền Thoại',
      rewardGems: 1000,
      rewardCardId: 'slifer-the-sky-dragon',
      rewardItem: '👑 Danh Hiệu VUA TRÒ CHƠI & Thần Osiris',
      fieldId: 'EGYPT',
      quoteStart: 'Giáng lâm đi! Thần Rồng Osiris, Cự Thần Binh Obelisk và Thần Mặt Trời Ra!',
      quoteWin: 'Sức mạnh của Tam Thần Ai Cập là bất khả chiến bại!',
      quoteLose: 'Chúc mừng bạn! Bạn đã vượt qua cả Tam Thần Ai Cập và chính thức trở thành VUA TRÒ CHƠI!',
      signatureCardId: 'slifer-the-sky-dragon',
      deckCardIds: [
        'slifer-the-sky-dragon',
        'obelisk-the-tormentor',
        'the-winged-dragon-of-ra',
        'dragon-master-knight',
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
