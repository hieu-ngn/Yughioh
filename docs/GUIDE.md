# 📖 Sổ Tay Hướng Dẫn Chỉnh Sửa Game (Developer Guide)

Tài liệu này giúp bạn nhanh chóng tìm đúng file cần mở khi muốn tự tay chỉnh sửa hoặc thêm nội dung mới vào game **Yu-Gi-Oh! Millennium Nexus**.

---

## 1. Bảng Tra Cứu Nhanh (Muốn sửa gì -> Mở file nào?)

| Việc bạn muốn làm | Đường dẫn file cần mở |
| :--- | :--- |
| Chỉnh **Máu (LP)** từ 4000 lên 8000, hoặc tăng **Gems ban đầu** lên 99999 | `src/cfg/gameCfg.ts` |
| Chỉnh **giá Gems khi chế tạo bài (Craft)** rẻ hơn | `src/cfg/gameCfg.ts` |
| Thêm hoặc sửa chỉ số **Quái Thú** (ATK, DEF, Level, Tên tiếng Việt) | `src/db/monsters.ts` |
| Thêm hoặc sửa **Bài Phép (Spell)** | `src/db/spells.ts` |
| Thêm hoặc sửa **Bài Bẫy (Trap)** | `src/db/traps.ts` |
| Đổi giá tiền **Gói Bài (Booster Pack)** hoặc sửa **Bộ Bài Khởi Đầu** | `src/db/packs.ts` |
| Thêm **Boss AI mới**, sửa lời thoại hoặc tăng tiền thưởng khi thắng Boss | `src/db/bots.ts` |
| Sửa khung màu thẻ bài 3D, hiệu ứng lấp lánh Holographic | `src/ui/Card.tsx` |
| Sửa thanh Menu trên cùng, Logo hoặc chỗ hiển thị Gems | `src/ui/Header.tsx` |
| Sửa giao diện bàn đấu (3 ô Quái thú, 3 ô Phép/Bẫy, thanh máu LP) | `src/pages/duel/DuelBoard.tsx` |
| Sửa công thức tính sát thương hoặc AI đánh bài | `src/pages/duel/DuelPage.tsx` |
| Sửa tỷ lệ quay ra bài hiếm (UR / Secret Rare) khi bóc gói bài | `src/pages/shop/ShopPage.tsx` |

---

## 2. Cách Thêm 1 Lá Bài Quái Thú Mới (Chỉ mất 30 giây)

Mở file `src/db/monsters.ts` và thêm 1 đoạn mẫu như sau vào danh sách `MONSTER_CARDS`:

```typescript
{
  id: 'dark-paladin',
  ygoproId: 98502113, // Mã số ảnh chuẩn của thẻ bài Yu-Gi-Oh!
  name: 'Dark Paladin',
  vietnameseName: 'Siêu Ma Đạo Kiếm Sĩ Dark Paladin',
  category: 'MONSTER',
  attribute: 'DARK',
  race: 'Spellcaster / Effect',
  level: 8,
  atk: 2900,
  def: 2400,
  rarity: 'SCR', // Độ hiếm: 'N' | 'R' | 'SR' | 'UR' | 'SCR'
  description: '[Hiệu ứng]: Khi triệu hồi thành công, tiêu diệt 1 quái thú mạnh nhất của đối phương!',
  effectType: 'DESTROY_1_MONSTER_ON_SUMMON',
  packId: 'MGD', // Thuộc gói bài: 'LOB' | 'MRD' | 'MGD'
  artColor: 'from-emerald-500 to-purple-900',
  imageUrl: imgUrl(98502113)
}
```
Sau khi lưu lại, lá bài sẽ **tự động** xuất hiện trong Gói bài tương ứng, trong Xưởng Chế Tạo Bài và có thể dùng để chiến đấu ngay!
