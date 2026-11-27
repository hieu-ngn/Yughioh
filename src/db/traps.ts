// ============================================================================
// KHO DỮ LIỆU THẺ BÀI CẠM BẪY - TRAPS (src/db/traps.ts)
// Muốn chỉnh sửa hoặc thêm bài Bẫy mới, bạn chỉ cần sửa file này!
// ============================================================================

import { YugiohCard } from '../types/game'
import { imgUrl } from './monsters'

export const TRAP_CARDS: YugiohCard[] = [
  {
    id: 'mirror-force',
    ygoproId: 44095762,
    name: 'Mirror Force',
    vietnameseName: 'Lồng Kính Phản Đòn (Mirror Force)',
    category: 'TRAP',
    race: 'Normal Trap',
    subType: 'NORMAL',
    rarity: 'UR',
    description: '[Bẫy tự động]: Khi quái thú đối phương tuyên bố tấn công, phản xạ ánh sáng tiêu diệt TẤT CẢ quái thú ở thế Công của đối phương!',
    effectType: 'TRAP_DESTROY_ALL_ATTACKERS',
    packId: 'MRD',
    artColor: 'from-pink-600 to-rose-950',
    imageUrl: imgUrl(44095762)
  },
  {
    id: 'magic-cylinder',
    ygoproId: 62279055,
    name: 'Magic Cylinder',
    vietnameseName: 'Ống Trụ Ma Thuật',
    category: 'TRAP',
    race: 'Normal Trap',
    subType: 'NORMAL',
    rarity: 'UR',
    description: '[Bẫy tự động]: Khi quái thú đối phương tấn công, vô hiệu đòn đánh và bắn trả toàn bộ chỉ số ATK của nó vào LP đối phương!',
    effectType: 'TRAP_REFLECT_ATTACK_DAMAGE',
    packId: 'MGD',
    artColor: 'from-fuchsia-600 to-purple-950',
    imageUrl: imgUrl(62279055)
  },
  {
    id: 'sakuretsu-armor',
    ygoproId: 56120475,
    name: 'Sakuretsu Armor',
    vietnameseName: 'Giáp Nổ Sakuretsu',
    category: 'TRAP',
    race: 'Normal Trap',
    subType: 'NORMAL',
    rarity: 'R',
    description: '[Bẫy tự động]: Khi quái thú đối phương tấn công, kích nổ bộ giáp tiêu diệt ngay quái thú tấn công đó!',
    effectType: 'TRAP_DESTROY_ATTACKER',
    packId: 'MRD',
    artColor: 'from-rose-600 to-pink-950',
    imageUrl: imgUrl(56120475)
  },
  {
    id: 'draining-shield',
    ygoproId: 43250041,
    name: 'Draining Shield',
    vietnameseName: 'Khiên Hấp Thụ Năng Lượng',
    category: 'TRAP',
    race: 'Normal Trap',
    subType: 'NORMAL',
    rarity: 'R',
    description: '[Bẫy tự động]: Khi đối phương tấn công, vô hiệu hóa đòn đánh đó và hồi phục LP cho bạn bằng đúng ATK của quái thú tấn công!',
    effectType: 'TRAP_NEGATE_AND_HEAL_1000',
    packId: 'MRD',
    artColor: 'from-pink-500 to-purple-900',
    imageUrl: imgUrl(43250041)
  },
  {
    id: 'call-of-the-haunted',
    ygoproId: 97077563,
    name: 'Call of the Haunted',
    vietnameseName: 'Tiếng Gọi Từ Mộ Cổ',
    category: 'TRAP',
    race: 'Continuous Trap',
    subType: 'CONTINUOUS',
    rarity: 'SR',
    description: '[Bẫy chủ động]: Triệu hồi đặc biệt quái thú mạnh nhất từ Mộ bài của bạn lên sân ở thế Tấn Công!',
    effectType: 'TRAP_REVIVE_IN_ATK',
    packId: 'MGD',
    artColor: 'from-purple-600 to-rose-950',
    imageUrl: imgUrl(97077563)
  }
]
