// ============================================================================
// DỮ LIỆU ĐỐI THỦ AI / BOSSES (src/db/bots.ts)
// Muốn thêm đối thủ mới, đổi phần thưởng Gems, lời thoại hoặc bộ bài của Boss, sửa ở đây!
// ============================================================================

import { OpponentAIProfile } from '../types/game'

export const AI_OPPONENTS: OpponentAIProfile[] = [
  {
    id: 'joey-wheeler',
    name: 'Joey Wheeler (Katsuya Jonouchi)',
    title: 'Chiến Binh Lửa & Rồng Đen',
    avatarEmoji: '🔥',
    accent: 'from-orange-500 to-red-700',
    difficulty: 'Dễ',
    rewardGems: 120,
    quoteStart: 'Nào bạn hiền! Hãy xem sức mạnh của Kiếm Sĩ Lửa và Rồng Đen Mắt Đỏ đây!',
    quoteWin: 'Haha! Cậu thấy tuyệt chiêu chiến binh của tớ thế nào?!',
    quoteLose: 'Chà, cậu mạnh thật đấy! Lần sau tớ nhất định không thua đâu!',
    signatureCardId: 'red-eyes-black-dragon',
    deckCardIds: [
      'red-eyes-black-dragon',
      'flame-swordsman',
      'flame-swordsman',
      'celtic-guardian',
      'celtic-guardian',
      '7-colored-fish',
      'la-jinn',
      'giant-soldier-of-stone',
      'curse-of-dragon',
      'horn-of-the-unicorn',
      'axe-of-despair',
      'dian-keto',
      'ookazi',
      'pot-of-greed',
      'sakuretsu-armor',
      'draining-shield'
    ]
  },
  {
    id: 'yugi-muto',
    name: 'Yami Yugi (Pharaoh Atem)',
    title: 'Vua Trò Chơi • Trò Chơi Ngàn Năm',
    avatarEmoji: '👁️',
    accent: 'from-purple-600 to-amber-500',
    difficulty: 'Trung Bình',
    rewardGems: 200,
    quoteStart: 'Đã đến lúc Duel! Hãy đặt niềm tin vào trái tim của những lá bài!',
    quoteWin: 'Trái tim của những lá bài không bao giờ phản bội người tin tưởng nó!',
    quoteLose: 'Một trận đấu tuyệt vời! Bạn xứng đáng là một bài thủ chân chính.',
    signatureCardId: 'dark-magician',
    deckCardIds: [
      'dark-magician',
      'dark-magician-girl',
      'summoned-skull',
      'skilled-dark-magician',
      'skilled-dark-magician',
      'breaker-the-magical-warrior',
      'mystical-elf',
      'giant-soldier-of-stone',
      'kuriboh',
      'pot-of-greed',
      'monster-reborn',
      'raigeki',
      'horn-of-the-unicorn',
      'mirror-force',
      'magic-cylinder',
      'sakuretsu-armor'
    ]
  },
  {
    id: 'seto-kaiba',
    name: 'Seto Kaiba',
    title: 'Chủ Tịch KaibaCorp • Bạo Chúa Rồng Trắng',
    avatarEmoji: '🐉',
    accent: 'from-cyan-400 to-blue-800',
    difficulty: 'Khó',
    rewardGems: 300,
    quoteStart: 'Hạng bài thủ tam lưu như ngươi mà dám thách đấu với Rồng Trắng Mắt Xanh của ta sao?!',
    quoteWin: 'Hahahaha! Hãy quỳ gối trước sức mạnh tuyệt đối của Blue-Eyes White Dragon!',
    quoteLose: 'Không thể nào!! Rồng Trắng Mắt Xanh của ta mà lại gục ngã sao?!',
    signatureCardId: 'blue-eyes-white-dragon',
    deckCardIds: [
      'blue-eyes-white-dragon',
      'blue-eyes-white-dragon',
      'cyber-dragon',
      'vorse-raider',
      'vorse-raider',
      'spear-dragon',
      'mechanicalchaser',
      'la-jinn',
      'pot-of-greed',
      'monster-reborn',
      'enemy-controller',
      'shrink',
      'axe-of-despair',
      'harpies-feather-duster',
      'mirror-force',
      'call-of-the-haunted'
    ]
  },
  {
    id: 'marik-gods',
    name: 'Pharaoh Tối Cao • Tam Thần Ai Cập',
    title: 'Thử Thách Thần Thánh Ngàn Năm',
    avatarEmoji: '⚡',
    accent: 'from-amber-400 via-red-600 to-purple-900',
    difficulty: 'Huyền Thoại',
    rewardGems: 500,
    quoteStart: 'Bóng tối ngàn năm sẽ nuốt chửng ngươi! Hãy chiêm ngưỡng cơn thịnh nộ của Tam Thần Ai Cập!',
    quoteWin: 'Không một phàm nhân nào có thể chống lại quyền năng của các vị Thần!',
    quoteLose: 'Ngươi... ngươi đã vượt qua cả Tam Thần Ai Cập?! Ngươi chính là Vua Trò Chơi mới!',
    signatureCardId: 'slifer-the-sky-dragon',
    deckCardIds: [
      'slifer-the-sky-dragon',
      'obelisk-the-tormentor',
      'winged-dragon-of-ra',
      'black-luster-soldier-envoy',
      'jinzo',
      'cyber-dragon',
      'vorse-raider',
      'gemini-elf',
      'breaker-the-magical-warrior',
      'spear-dragon',
      'raigeki',
      'harpies-feather-duster',
      'pot-of-greed',
      'monster-reborn',
      'mirror-force',
      'magic-cylinder'
    ]
  }
]
