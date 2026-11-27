// ============================================================================
// BẢN ĐỒ CỐT TRUYỆN ANIME & ĐẤU TỰ DO PIXEL H5 (src/pages/duel/BotSelect.tsx)
// Chế độ Vượt Ải Cốt Truyện 3 Chương (có Hộp thoại RPG) + Chế độ Đấu Tự Do
// ============================================================================

import React, { useState } from 'react'
import { STORY_STAGES, AI_OPPONENTS, CARD_MAP } from '../../db'
import { OpponentAIProfile, StoryStage } from '../../types/game'
import { sfx } from '../../utils/sfx'
import {
  Swords,
  Gem,
  Play,
  MapPin,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Trophy,
  Gift
} from 'lucide-react'

interface BotSelectProps {
  selectedOpponent: OpponentAIProfile
  clearedStages: number[]
  onSelectOpponent: (opp: OpponentAIProfile) => void
  onStartDuel: (opp: OpponentAIProfile, stageNumber?: number) => void
}

export const BotSelect: React.FC<BotSelectProps> = ({
  selectedOpponent,
  clearedStages,
  onSelectOpponent,
  onStartDuel
}) => {
  const [mode, setMode] = useState<'STORY' | 'FREE'>('STORY')
  const [activeChapter, setActiveChapter] = useState<'ALL' | StoryStage['chapterId']>('ALL')
  const [activeStage, setActiveStage] = useState<StoryStage>(STORY_STAGES[0])

  const filteredStages =
    activeChapter === 'ALL'
      ? STORY_STAGES
      : STORY_STAGES.filter(s => s.chapterId === activeChapter)

  const highestCleared = clearedStages.length > 0 ? Math.max(...clearedStages) : 0

  return (
    <div className="space-y-6">
      {/* Banner Tiêu Đề Phong Cách Pixel RPG Tươi Sáng */}
      <div className="pixel-box bg-gradient-to-r from-amber-300 via-yellow-200 to-sky-200 p-5 md:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-900 text-yellow-300 font-pixel text-[10px]">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>YU-GI-OH! H5 PIXEL STORY CAMPAIGN</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">
            🗺️ Hành Trình Vua Trò Chơi (Anime Story Mode)
          </h2>
          <p className="text-xs md:text-sm font-bold text-slate-800">
            Vượt qua 8 ải cốt truyện từ <span className="text-rose-700 underline">Đảo Vương Quốc Bài Thủ</span>, <span className="text-blue-800 underline">Giải Đấu Battle City</span> tới <span className="text-amber-900 underline">Ký Ức Pharaoh Ai Cập</span> để nhận Gems và **Thẻ Bài SSR/UR Đặc Trưng của Boss**!
          </p>
        </div>

        {/* Nút Chuyển Chế Độ: Cốt Truyện Anime vs Đấu Tự Do */}
        <div className="flex items-center gap-2 bg-amber-100 p-1.5 rounded-lg border-2 border-slate-900">
          <button
            onClick={() => {
              sfx.playClick()
              setMode('STORY')
            }}
            className={`px-4 py-2 rounded font-black text-xs flex items-center gap-1.5 transition ${
              mode === 'STORY'
                ? 'bg-rose-500 text-white border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]'
                : 'text-slate-800 hover:bg-amber-200'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Cốt Truyện Anime ({clearedStages.length}/{STORY_STAGES.length})</span>
          </button>

          <button
            onClick={() => {
              sfx.playClick()
              setMode('FREE')
            }}
            className={`px-4 py-2 rounded font-black text-xs flex items-center gap-1.5 transition ${
              mode === 'FREE'
                ? 'bg-sky-400 text-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]'
                : 'text-slate-800 hover:bg-amber-200'
            }`}
          >
            <Swords className="w-4 h-4" />
            <span>Đấu Tự Do (Cày Gems)</span>
          </button>
        </div>
      </div>

      {mode === 'STORY' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* CỘT TRÁI (7 PHẦN): BẢN ĐỒ CÁC ẢI CỐT TRUYỆN */}
          <div className="lg:col-span-7 space-y-4">
            {/* Bộ lọc Chương (Chapters) */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'ALL', label: '🌟 Tất Cả 3 Chương (8 Ải)' },
                { id: 'DUELIST_KINGDOM', label: '🏰 Chương 1: Đảo Bài Thủ' },
                { id: 'BATTLE_CITY', label: '🏙️ Chương 2: Battle City' },
                { id: 'PHARAOH_MEMORIES', label: '🏜️ Chương 3: Ai Cập Cổ Đại' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    sfx.playClick()
                    setActiveChapter(tab.id as 'ALL' | StoryStage['chapterId'])
                  }}
                  className={`px-3 py-1.5 rounded font-black text-xs pixel-btn ${
                    activeChapter === tab.id
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-white text-slate-800 hover:bg-amber-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Danh sách các Ải Cốt Truyện */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredStages.map(stage => {
                const isSelected = activeStage.id === stage.id
                const isCleared = clearedStages.includes(stage.stageNumber)
                const isNextTarget = stage.stageNumber === highestCleared + 1
                const rewardCard = stage.opponent.rewardCardId ? CARD_MAP[stage.opponent.rewardCardId] : null

                return (
                  <div
                    key={stage.id}
                    onClick={() => {
                      sfx.playClick()
                      setActiveStage(stage)
                    }}
                    className={`pixel-box p-4 cursor-pointer transition-all flex flex-col justify-between relative ${
                      isSelected
                        ? 'bg-yellow-200 -translate-y-1 ring-4 ring-rose-500'
                        : isCleared
                        ? 'bg-emerald-100 hover:bg-emerald-200/80'
                        : 'bg-white hover:bg-amber-50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded bg-slate-900 text-yellow-300 font-pixel text-[9px]">
                          ẢI #{stage.stageNumber}
                        </span>

                        {isCleared ? (
                          <span className="px-2 py-0.5 rounded bg-emerald-600 text-white border border-slate-900 text-[10px] font-black flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> ĐÃ QUA ẢI
                          </span>
                        ) : isNextTarget ? (
                          <span className="px-2 py-0.5 rounded bg-rose-500 text-white border border-slate-900 text-[10px] font-black animate-bounce">
                            🔥 NHIỆM VỤ MỚI
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded bg-amber-300 text-slate-950 border border-slate-900 text-[10px] font-black">
                            Độ khó: {stage.opponent.difficulty}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg border-2 border-slate-900 bg-amber-100 flex items-center justify-center text-2xl shrink-0 shadow-sm">
                          {stage.opponent.avatarEmoji}
                        </div>
                        <div>
                          <div className="text-[10px] font-extrabold text-rose-700 uppercase">
                            📍 {stage.locationName}
                          </div>
                          <h3 className="font-black text-sm text-slate-950 leading-snug">
                            {stage.title}
                          </h3>
                          <div className="text-xs font-bold text-slate-700">
                            Boss: {stage.opponent.name}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t-2 border-slate-900/20 flex items-center justify-between text-xs">
                      <span className="font-black text-amber-800 flex items-center gap-1">
                        <Gem className="w-3.5 h-3.5 text-amber-600" /> +{stage.opponent.rewardGems} Gems
                      </span>

                      {rewardCard && (
                        <span className="font-black text-purple-800 bg-purple-200 border border-slate-900 px-1.5 py-0.5 rounded text-[10px] flex items-center gap-1">
                          <Gift className="w-3 h-3" /> Tặng: {rewardCard.vietnameseName}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* CỘT PHẢI (5 PHẦN): HỘP THOẠI CỐT TRUYỆN RPG & NÚT VÀO TRẬN */}
          <div className="lg:col-span-5">
            <div className="pixel-box bg-amber-50 p-5 space-y-4 sticky top-24">
              <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3">
                <div>
                  <span className="text-[10px] font-black uppercase text-rose-700">
                    {activeStage.chapterTitle}
                  </span>
                  <h3 className="text-xl font-black text-slate-950">
                    {activeStage.title}
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-lg border-2 border-slate-900 bg-yellow-300 flex items-center justify-center text-3xl">
                  {activeStage.opponent.avatarEmoji}
                </div>
              </div>

              {/* Tóm tắt bối cảnh tập phim */}
              <div className="p-3 rounded-lg bg-white border-2 border-slate-900 text-xs font-semibold text-slate-800 leading-relaxed">
                📖 <strong>Bối cảnh Anime ({activeStage.locationName}):</strong> {activeStage.storyIntro}
              </div>

              {/* Hộp thoại đối thoại Pixel RPG giữa các nhân vật */}
              <div className="space-y-2.5">
                <div className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-rose-600" />
                  <span>Hội Thoại Trước Trận Đấu:</span>
                </div>

                {activeStage.dialogueBefore.map((dlg, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border-2 border-slate-900 flex items-start gap-2.5 text-xs ${
                      idx % 2 === 0 ? 'bg-rose-100' : 'bg-sky-100'
                    }`}
                  >
                    <span className="text-2xl shrink-0">{dlg.avatar}</span>
                    <div>
                      <div className="font-black text-slate-950">{dlg.speaker}:</div>
                      <div className="font-semibold text-slate-800 mt-0.5">"{dlg.line}"</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Thẻ Bài Át Chủ Bài & Phần Thưởng Khi Thắng Ải */}
              {(() => {
                const sigCard = CARD_MAP[activeStage.opponent.signatureCardId]
                const rewardCard = activeStage.opponent.rewardCardId
                  ? CARD_MAP[activeStage.opponent.rewardCardId]
                  : null

                return (
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {sigCard && (
                      <div className="p-2.5 rounded-lg bg-white border-2 border-slate-900 flex items-center gap-2">
                        <img
                          src={sigCard.imageUrl}
                          alt={sigCard.name}
                          className="w-10 h-14 rounded object-cover border border-slate-900 shrink-0"
                        />
                        <div className="text-[11px] min-w-0">
                          <div className="text-[9px] font-black text-rose-600 uppercase">Át Chủ Bài Boss:</div>
                          <div className="font-black text-slate-950 truncate">{sigCard.vietnameseName}</div>
                          <div className="text-[10px] font-bold text-slate-700">
                            ATK {sigCard.atk}
                          </div>
                        </div>
                      </div>
                    )}

                    {rewardCard && (
                      <div className="p-2.5 rounded-lg bg-yellow-100 border-2 border-slate-900 flex items-center gap-2">
                        <img
                          src={rewardCard.imageUrl}
                          alt={rewardCard.name}
                          className="w-10 h-14 rounded object-cover border border-slate-900 shrink-0"
                        />
                        <div className="text-[11px] min-w-0">
                          <div className="text-[9px] font-black text-emerald-700 uppercase">Thưởng Qua Ải:</div>
                          <div className="font-black text-slate-950 truncate">{rewardCard.vietnameseName}</div>
                          <div className="text-[10px] font-black text-amber-800">
                            +{activeStage.opponent.rewardGems} Gems & 1 Lá
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })()}

              {/* Nút Bắt Đầu Ải Cốt Truyện */}
              <button
                onClick={() => {
                  sfx.playSummon(true)
                  onSelectOpponent(activeStage.opponent)
                  onStartDuel(activeStage.opponent, activeStage.stageNumber)
                }}
                className="w-full py-3.5 rounded-lg bg-gradient-to-r from-rose-500 via-amber-400 to-yellow-300 text-slate-950 font-black text-sm pixel-btn flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5 fill-slate-950" />
                <span>VÀO TRẬN ĐẤU ẢI #{activeStage.stageNumber} NGAY!</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* CHẾ ĐỘ ĐẤU TỰ DO (FREE DUEL) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {AI_OPPONENTS.map(opp => {
            const isSelected = selectedOpponent.id === opp.id
            const sigCard = CARD_MAP[opp.signatureCardId]
            return (
              <div
                key={opp.id}
                onClick={() => {
                  sfx.playClick()
                  onSelectOpponent(opp)
                }}
                className={`pixel-box p-5 cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected ? 'bg-yellow-200 -translate-y-1' : 'bg-white hover:bg-amber-50'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{opp.avatarEmoji}</span>
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded bg-amber-300 text-slate-950 border-2 border-slate-900">
                      Độ khó: {opp.difficulty}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-slate-950 leading-snug">{opp.name}</h3>
                    <p className="text-xs font-bold text-rose-700">{opp.title}</p>
                  </div>

                  <p className="text-xs italic font-semibold text-slate-800 bg-amber-50 p-2.5 rounded border-2 border-slate-900">
                    "{opp.quoteStart}"
                  </p>

                  {sigCard && (
                    <div className="flex items-center gap-2.5 p-2 rounded bg-sky-100 border-2 border-slate-900">
                      <img
                        src={sigCard.imageUrl}
                        alt={sigCard.name}
                        className="w-10 h-14 rounded object-cover border border-slate-900"
                      />
                      <div className="text-xs">
                        <div className="text-[10px] font-bold text-slate-700">Át Chủ Bài:</div>
                        <div className="font-black text-slate-950">{sigCard.vietnameseName}</div>
                        <div className="text-[10px] text-rose-700 font-black">
                          ATK {sigCard.atk} / DEF {sigCard.def}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t-2 border-slate-900/20 flex items-center justify-between">
                  <span className="text-xs font-black text-emerald-800 flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5" /> +{opp.rewardGems} Gems
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      sfx.playSummon(false)
                      onSelectOpponent(opp)
                      onStartDuel(opp)
                    }}
                    className="px-4 py-2 rounded bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs pixel-btn flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 fill-slate-950" />
                    <span>DUEL NGAY!</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
