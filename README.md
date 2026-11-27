# 千年 Yu-Gi-Oh! Millennium Nexus

Web Game **Yu-Gi-Oh! Trading Card Game** được xây dựng bằng **React + TypeScript + Tailwind CSS (Vite)** với kiến trúc chia nhỏ thư mục rõ ràng từ ngoài trang chủ vào trong để dễ dàng tùy chỉnh và mở rộng.

---

## 📁 Cấu Trúc Thư Mục Dự Án (Project Directory Structure)

```text
Yughioh/
├── 📁 config/               # ⚙️ CẤU HÌNH HỆ THỐNG (Tailwind, PostCSS, TypeScript)
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.app.json
│   └── tsconfig.node.json
│
├── 📁 docs/                 # 📖 TÀI LIỆU HƯỚNG DẪN & LỘ TRÌNH PHÁT TRIỂN
│   ├── GUIDE.md             # Sổ tay hướng dẫn tự chỉnh sửa bài, máu LP, Gems, Boss AI
│   └── ROADMAP.md           # Kế hoạch nâng cấp các giai đoạn tiếp theo
│
├── 📁 public/               # 🖼️ TÀI NGUYÊN TĨNH (Icon Trò Chơi Ngàn Năm, Ảnh...)
│   └── millennium-puzzle.svg
│
├── 📁 scripts/              # 🚀 CÔNG CỤ CHẠY NHANH
│   └── start-game.bat       # Nháy đúp để khởi động ngay server game trên Windows
│
└── 📁 src/                  # 💻 MÃ NGUỒN CHÍNH CỦA GAME
    ├── 📁 cfg/              # Thông số game (gameCfg.ts: Máu LP, Gems, Giá Craft)
    ├── 📁 db/               # Kho dữ liệu (monsters.ts, spells.ts, traps.ts, packs.ts, bots.ts)
    ├── 📁 ui/               # Giao diện dùng chung (Card.tsx, Header.tsx, CardModal.tsx)
    ├── 📁 pages/            # 3 Màn hình chơi chính:
    │   ├── 📁 duel/         # Đấu Trường (BotSelect, DuelBoard, DuelLog, duelLogic, DuelPage)
    │   ├── 📁 shop/         # Mở Gói Bài (ShopPage.tsx)
    │   └── 📁 deck/         # Xếp Bộ Bài & Chế Tạo (DeckPage.tsx)
    ├── 📁 utils/            # Lưu/Đọc dữ liệu người chơi (storage.ts)
    └── 📁 types/            # Kiểu dữ liệu (game.ts)
```

---

## 🛠️ Hướng Dẫn Chỉnh Sửa Nhanh Cho Bạn (Chi tiết xem tại `docs/GUIDE.md`)

- **Muốn chỉnh Máu (LP) hoặc tăng Gems khởi đầu lên 9999**: Mở `src/cfg/gameCfg.ts`.
- **Muốn sửa ATK/DEF hoặc thêm Quái Thú mới**: Mở `src/db/monsters.ts`.
- **Muốn thêm Bài Phép hoặc Bài Bẫy**: Mở `src/db/spells.ts` hoặc `src/db/traps.ts`.
- **Muốn sửa lời thoại, phần thưởng hoặc thêm Boss AI mới**: Mở `src/db/bots.ts`.
- **Muốn sửa giá tiền gói bài trong Shop**: Mở `src/db/packs.ts`.

---

## 🚀 Cài Đặt & Chạy Dự Án

Bạn có thể nháy đúp vào file `scripts/start-game.bat` trên Windows, hoặc chạy lệnh:

```bash
npm install
npm run dev
```
