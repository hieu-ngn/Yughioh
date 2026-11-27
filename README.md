# 千年 Yu-Gi-Oh! Millennium Nexus

Web Game **Yu-Gi-Oh! Trading Card Game** được xây dựng bằng **React + TypeScript + Tailwind CSS (Vite)** với kiến trúc chia nhỏ thư mục rõ ràng để dễ dàng tùy chỉnh và mở rộng.

---

## 📁 Cấu Trúc Thư Mục Dự Án (Folder Structure)

```text
src/
├── cfg/                     # ⚙️ CONFIG - Cấu hình thông số game
│   └── gameCfg.ts           # Chỉnh Máu (LP), Gems khởi đầu, giá Craft bài, giới hạn bộ bài
│
├── db/                      # 🗄️ DATABASE - Kho dữ liệu Thẻ bài, Gói bài & Boss AI
│   ├── monsters.ts          # Danh sách thẻ bài Quái Thú (Lv 1-4, Lv 5-6, Lv 7-10)
│   ├── spells.ts            # Danh sách thẻ bài Phép Thuật (Raigeki, Pot of Greed...)
│   ├── traps.ts             # Danh sách thẻ bài Cạm Bẫy (Mirror Force, Magic Cylinder...)
│   ├── packs.ts             # Danh sách 3 Gói bài Shop & Bộ bài mặc định (Starter Deck)
│   ├── bots.ts              # Danh sách 4 đối thủ AI (Joey, Yugi, Kaiba, Pharaoh Tối Cao)
│   └── index.ts             # File tự động gom tất cả dữ liệu trong db/ để xuất ra
│
├── ui/                      # 🎨 UI - Thành phần giao diện dùng chung
│   ├── Card.tsx             # Hiển thị 1 lá bài 3D Holographic
│   ├── Header.tsx           # Thanh menu điều hướng trên cùng & hiển thị Gems
│   └── CardModal.tsx        # Hộp thoại phóng to xem thông tin chi tiết lá bài
│
├── pages/                   # 🎮 PAGES - 3 Màn hình chơi chính
│   ├── duel/                # ⚔️ Màn hình Đấu Trường (Speed Duel Arena)
│   │   ├── BotSelect.tsx    # Giao diện chọn đối thủ AI trước khi vào trận
│   │   ├── DuelBoard.tsx    # Giao diện bàn đấu 3 ô Quái + 3 ô Phép/Bẫy + Bài trên tay
│   │   ├── DuelLog.tsx      # Cột nhật ký trận đấu và mẹo chiến thuật
│   │   ├── duelLogic.ts     # Hàm trộn bài, kiểm tra hiến tế & kiểm tra bẫy phản đòn
│   │   └── DuelPage.tsx     # Kết nối toàn bộ bàn đấu và điều khiển lượt AI
│   │
│   ├── shop/                # 🎴 Màn hình Mở Gói Bài (Pack Opening Simulator)
│   │   └── ShopPage.tsx     # Giao diện mua gói bài, hiệu ứng lật bài & pháo hoa
│   │
│   └── deck/                # 📚 Màn hình Quản Lý Bộ Bài (Deck Builder & Craft)
│       └── DeckPage.tsx     # Tìm kiếm, lọc bài, tự xếp bộ mạnh nhất & chế tạo bài
│
├── utils/                   # 🛠️ UTILS - Các hàm tiện ích phụ trợ
│   └── storage.ts           # Tự động lưu/đọc Gems, Kho bài, Bộ bài từ trình duyệt
│
├── types/                   # 📐 TYPES - Định nghĩa kiểu dữ liệu TypeScript
│   └── game.ts
│
└── App.tsx                  # Điểm ghép nối toàn bộ ứng dụng
```

---

## 🛠️ Hướng Dẫn Chỉnh Sửa Nhanh Cho Người Phát Triển

- **Muốn chỉnh Máu (LP) hoặc tăng Gems khởi đầu lên 9999**: Mở `src/cfg/gameCfg.ts`.
- **Muốn sửa ATK/DEF hoặc thêm Quái Thú mới**: Mở `src/db/monsters.ts`.
- **Muốn thêm Bài Phép hoặc Bài Bẫy**: Mở `src/db/spells.ts` hoặc `src/db/traps.ts`.
- **Muốn sửa lời thoại, phần thưởng hoặc thêm Boss AI mới**: Mở `src/db/bots.ts`.
- **Muốn sửa giá tiền gói bài trong Shop**: Mở `src/db/packs.ts`.

---

## 🚀 Cài Đặt & Chạy Dự Án

```bash
npm install
npm run dev
```
