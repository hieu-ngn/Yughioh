import React from 'react'
import { Swords, PackageOpen, Layers, Sparkles } from 'lucide-react'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#070B14] text-slate-100">
      <header className="border-b border-amber-500/20 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Sparkles className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <h1 className="font-cinzel text-xl font-black tracking-wider bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 bg-clip-text text-transparent">
                YU-GI-OH! MILLENNIUM NEXUS
              </h1>
              <p className="text-xs text-slate-400">Speed Duel Arena • Pack Simulator • Deck Builder</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-amber-400 border border-amber-500/30 px-3 py-1.5 rounded-full bg-amber-500/10">
            <span>Initializing Millennium Engine...</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div className="p-6 rounded-2xl border border-amber-500/30 bg-slate-900/70 flex flex-col items-center text-center gap-3">
          <Swords className="w-12 h-12 text-amber-400" />
          <h2 className="font-cinzel text-lg font-bold text-amber-300">Đấu Trường Duel Arena</h2>
          <p className="text-sm text-slate-400">Triệu hồi quái thú, úp bài Phép/Bẫy và đối đầu trực tiếp với các huyền thoại AI.</p>
        </div>
        <div className="p-6 rounded-2xl border border-purple-500/30 bg-slate-900/70 flex flex-col items-center text-center gap-3">
          <PackageOpen className="w-12 h-12 text-purple-400" />
          <h2 className="font-cinzel text-lg font-bold text-purple-300">Mở Gói Bài (Booster Packs)</h2>
          <p className="text-sm text-slate-400">Săn thẻ bài Ultra Rare & Secret Rare từ các gói Legend of Blue Eyes, Metal Raiders, Spell Ruler.</p>
        </div>
        <div className="p-6 rounded-2xl border border-cyan-500/30 bg-slate-900/70 flex flex-col items-center text-center gap-3">
          <Layers className="w-12 h-12 text-cyan-400" />
          <h2 className="font-cinzel text-lg font-bold text-cyan-300">Quản Lý Bộ Bài (Deck Builder)</h2>
          <p className="text-sm text-slate-400">Xây dựng chiến thuật tối ưu từ kho bài đã mở và tùy chỉnh bộ bài ra trận.</p>
        </div>
      </main>
    </div>
  )
}
