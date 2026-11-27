# 🗺️ Lộ Trình Phát Triển Dự Án (Development Roadmap)

## ✅ Giai Đoạn 1: Nền Tảng Cốt Lõi (Đã Hoàn Thành)
- [x] Khởi tạo dự án React + TypeScript + Tailwind CSS (Vite).
- [x] Kho dữ liệu 39 thẻ bài kinh điển (Quái thú, Phép, Bẫy, Tam Thần Ai Cập).
- [x] Giao diện thẻ bài 3D Holographic (`src/ui/Card.tsx`).
- [x] Hệ thống Mở Gói Bài (`src/pages/shop/ShopPage.tsx`) với 3 gói Booster Pack và pháo hoa.
- [x] Hệ thống Quản Lý Bộ Bài & Xưởng Chế Tạo (`src/pages/deck/DeckPage.tsx`).
- [x] Đấu Trường Speed Duel vs 4 Boss AI (`src/pages/duel/`) có Triệu hồi Hiến tế và Bẫy phản đòn tự động.
- [x] Sắp xếp cấu trúc thư mục chuẩn (`config/`, `docs/`, `public/`, `scripts/`, `src/`).

---

## 🔜 Giai Đoạn 2: Mở Rộng Thẻ Bài & Cơ Chế Dung Hợp (Fusion & Ritual)
- [ ] Thêm khu vực **Extra Deck (Bộ Bài Phụ)** chứa các quái thú Dung Hợp:
  - *Blue-Eyes Ultimate Dragon* (Rồng Trắng Mắt Xanh 3 Đầu - ATK 4500)
  - *Black Skull Dragon* (Rồng Đen Ác Ma - ATK 3200)
  - *Dark Paladin* (Siêu Ma Đạo Kiếm Sĩ - ATK 2900)
- [ ] Thêm lá bài phép **Polymerization (Dung Hợp)** vào `src/db/spells.ts`.
- [ ] Thêm hiệu ứng **Môi Trường (Field Spell)** như *Yami (Bóng Đêm)*, *Mountain (Đỉnh Núi)*.

---

## 🔜 Giai Đoạn 3: Âm Thanh & Hiệu Ứng Chiến Đấu (Audio & VFX)
- [ ] Thêm `src/utils/sound.ts` phát âm thanh Web Audio API khi:
  - Rút bài, Lật bài hiếm, Triệu hồi quái thú, Phóng sấm sét / chém kiếm, Trừ điểm gốc (LP) kêu leng keng chuẩn anime.
- [ ] Hiệu ứng rung màn hình (Screen Shake) khi Thần Ai Cập hoặc Rồng Trắng Mắt Xanh tấn công trực diện.

---

## 🔜 Giai Đoạn 4: Chế Độ Tháp Đấu Battle City & Thành Tựu
- [ ] Chế độ leo tháp **Battle City Tournament** đánh thắng liên tiếp nhiều Boss để mở khóa danh hiệu **Vua Trò Chơi**.
- [ ] Hệ thống **Nhiệm Vụ Hàng Ngày (Daily Quests)** thưởng Gems.
