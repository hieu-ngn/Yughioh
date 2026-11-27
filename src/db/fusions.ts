// ============================================================================
// CÔNG THỨC DUNG HỢP QUÁI THÚ ANIME YU-GI-OH! (src/db/fusions.ts)
// Khi người chơi có thẻ bài phép Polymerization (hoặc Eye of Timaeus) + các nguyên liệu
// trên sân hoặc trên tay, có thể triệu hồi Dung Hợp ngay quái thú Fusion 2.5D!
// ============================================================================

export interface FusionRecipe {
  resultCardId: string
  vietnameseName: string
  materials: string[] // Danh sách ID các quái thú nguyên liệu cần có (trên sân hoặc trên tay)
  catalystIds: string[] // Bài phép xúc tác (VD: 'polymerization', 'the-eye-of-timaeus')
  description: string
}

export const FUSION_RECIPES: FusionRecipe[] = [
  {
    resultCardId: 'gaia-the-dragon-champion',
    vietnameseName: 'Long Kỵ Sĩ Gaia (ATK 2600)',
    materials: ['gaia-the-fierce-knight', 'curse-of-dragon'],
    catalystIds: ['polymerization'],
    description: 'Kỵ Sĩ Gaia Ác Liệt + Rồng Nguyền Rủa'
  },
  {
    resultCardId: 'thousand-dragon',
    vietnameseName: 'Rồng Ngàn Năm (ATK 2400)',
    materials: ['baby-dragon', 'time-wizard'],
    catalystIds: ['polymerization'],
    description: 'Rồng Con Đáng Yêu + Phù Thủy Thời Gian'
  },
  {
    resultCardId: 'black-skull-dragon',
    vietnameseName: 'Rồng Đen Ác Ma (ATK 3200)',
    materials: ['red-eyes-black-dragon', 'summoned-skull'],
    catalystIds: ['polymerization'],
    description: 'Rồng Đen Mắt Đỏ + Ác Ma Triệu Hồi'
  },
  {
    resultCardId: 'chimera-the-flying-mythical-beast',
    vietnameseName: 'Thần Thú Chimera Bay (ATK 2100)',
    materials: ['gazelle-the-king-of-mythical-beasts', 'berfomet'],
    catalystIds: ['polymerization'],
    description: 'Vua Thú Gazelle + Ác Ma Có Cánh Berfomet'
  },
  {
    resultCardId: 'dark-paladin',
    vietnameseName: 'Siêu Ma Đạo Kiếm Sĩ Dark Paladin (ATK 2900)',
    materials: ['dark-magician', 'buster-blader'],
    catalystIds: ['polymerization', 'the-eye-of-timaeus'],
    description: 'Phù Thủy Áo Đen + Kiếm Sĩ Diệt Rồng Buster'
  },
  {
    resultCardId: 'blue-eyes-ultimate-dragon',
    vietnameseName: 'Rồng Trắng Mắt Xanh 3 Đầu (ATK 4500)',
    materials: ['blue-eyes-white-dragon', 'blue-eyes-white-dragon'],
    catalystIds: ['polymerization'],
    description: '2x Rồng Trắng Mắt Xanh + Phép Dung Hợp'
  },
  {
    resultCardId: 'dragon-master-knight',
    vietnameseName: 'Long Kỵ Sĩ Tối Thượng (ATK 5000)',
    materials: ['blue-eyes-ultimate-dragon', 'black-luster-soldier'],
    catalystIds: ['polymerization'],
    description: 'Rồng Trắng 3 Đầu + Chiến Binh Hỗn Mang BLS'
  },
  {
    resultCardId: 'xyz-dragon-cannon',
    vietnameseName: 'Đại Bác Rồng Hợp Thể XYZ (ATK 2800)',
    materials: ['x-head-cannon', 'y-dragon-head'],
    catalystIds: ['polymerization', 'z-metal-tank'],
    description: 'Chiến Cơ Đại Bác X + Đầu Rồng Cơ Khí Y'
  },
  {
    resultCardId: 'thousand-eyes-restrict',
    vietnameseName: 'Tà Thần Ngàn Mắt (Pegasus Fusion)',
    materials: ['relinquished'],
    catalystIds: ['polymerization'],
    description: 'Ác Ma Bắt Hồn Relinquished + Phép Dung Hợp'
  }
]
