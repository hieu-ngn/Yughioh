// ============================================================================
// ĐIỂM KẾT NỐI TOÀN BỘ ỨNG DỤNG PIXEL H5 (src/App.tsx)
// Quản lý Gems, Kho Bài, Bộ Bài, Tiến trình Cốt Truyện 8 Ải & 3 Màn Hình Chơi
// ============================================================================

import React, { useState, useEffect } from 'react'
import { ALL_CARDS, CARD_MAP, INITIAL_COLLECTION, STARTER_DECK_IDS } from './db'
import { GAME_CFG } from './cfg/gameCfg'
import {
  STORAGE_KEYS,
  loadSavedGems,
  loadSavedWins,
  loadSavedCollection,
  loadSavedDeck,
  loadSavedClearedStages
} from './utils/storage'
import { YugiohCard } from './types/game'
import { Header, NavTab } from './ui/Header'
import { CardModal } from './ui/CardModal'
import { SaveModal, FullSavePayload } from './ui/SaveModal'
import { DuelPage } from './pages/duel/DuelPage'
import { ShopPage } from './pages/shop/ShopPage'
import { DeckPage } from './pages/deck/DeckPage'
import { Sparkles } from 'lucide-react'

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('DUEL')
  const [gems, setGems] = useState<number>(loadSavedGems)
  const [wins, setWins] = useState<number>(loadSavedWins)
  const [collection, setCollection] = useState<Record<string, number>>(loadSavedCollection)
  const [deckIds, setDeckIds] = useState<string[]>(loadSavedDeck)
  const [clearedStages, setClearedStages] = useState<number[]>(loadSavedClearedStages)

  const [inspectedCard, setInspectedCard] = useState<YugiohCard | null>(null)
  const [saveModalOpen, setSaveModalOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GEMS, String(gems))
  }, [gems])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WINS, String(wins))
  }, [wins])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COLLECTION, JSON.stringify(collection))
  }, [collection])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DECK, JSON.stringify(deckIds))
  }, [deckIds])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CLEARED_STAGES, JSON.stringify(clearedStages))
  }, [clearedStages])

  const showToast = (msg: string) => {
    setToastMsg(msg)
    setTimeout(() => {
      setToastMsg(prev => (prev === msg ? null : prev))
    }, 3200)
  }

  const handleOpenPack = (cost: number, drawnCards: YugiohCard[]) => {
    setGems(prev => Math.max(0, prev - cost))
    setCollection(prev => {
      const next = { ...prev }
      for (const c of drawnCards) {
        next[c.id] = (next[c.id] || 0) + 1
      }
      return next
    })
  }

  const handleCraftCard = (card: YugiohCard, cost: number) => {
    if (gems < cost) return
    setGems(prev => prev - cost)
    setCollection(prev => ({
      ...prev,
      [card.id]: (prev[card.id] || 0) + 1
    }))
    showToast(`✨ Chế tạo thành công [${card.vietnameseName}]!`)
  }

  const handleWinDuel = (
    rewardGems: number,
    opponentName: string,
    rewardCardId?: string,
    stageNumber?: number
  ) => {
    setGems(prev => prev + rewardGems)
    setWins(prev => prev + 1)

    if (stageNumber !== undefined && !clearedStages.includes(stageNumber)) {
      setClearedStages(prev => [...prev, stageNumber])
    }

    if (rewardCardId && CARD_MAP[rewardCardId]) {
      const card = CARD_MAP[rewardCardId]
      setCollection(prev => ({
        ...prev,
        [rewardCardId]: (prev[rewardCardId] || 0) + 1
      }))
      showToast(`🏆 Thắng ${opponentName}! +${rewardGems} Gems & Nhận thẻ [${card.vietnameseName}]!`)
    } else {
      showToast(`🏆 Đánh bại ${opponentName}! Nhận +${rewardGems} Gems!`)
    }
  }

  const handleResetSave = () => {
    if (!window.confirm(`Bạn có chắc muốn đặt lại dữ liệu về mặc định (${GAME_CFG.START_GEMS} Gems, Cốt truyện Ải 1 & Bộ bài khởi đầu)?`)) return
    setGems(GAME_CFG.START_GEMS)
    setWins(0)
    setCollection(INITIAL_COLLECTION)
    setDeckIds(STARTER_DECK_IDS)
    setClearedStages([])
    showToast('🔄 Đã khôi phục dữ liệu mặc định!')
  }

  const handleImportSave = (payload: FullSavePayload) => {
    setGems(payload.gems)
    setWins(payload.wins || 0)
    setClearedStages(payload.clearedStages || [])
    setCollection(payload.collection)
    setDeckIds(payload.deckIds)
    showToast('🎉 Đã khôi phục tiến trình từ File Save (.json)!')
  }

  const uniqueOwnedCount = Object.keys(collection).filter(k => (collection[k] || 0) > 0).length

  return (
    <div className="min-h-screen flex flex-col text-slate-900">
      {/* Thanh Menu Điều Hướng Pixel H5 Trên Cùng */}
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        gems={gems}
        wins={wins}
        uniqueOwnedCount={uniqueOwnedCount}
        totalCardCount={ALL_CARDS.length}
        deckSize={deckIds.length}
        onOpenSaveModal={() => setSaveModalOpen(true)}
      />

      {/* Thông báo góc dưới bên phải */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 pixel-box bg-yellow-300 text-slate-950 font-black text-xs flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-rose-600" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Nội dung chính của 3 màn hình chơi */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {activeTab === 'DUEL' && (
          <DuelPage
            playerDeckIds={deckIds}
            clearedStages={clearedStages}
            onWinDuel={handleWinDuel}
            onInspectCard={setInspectedCard}
          />
        )}

        {activeTab === 'PACKS' && (
          <ShopPage
            gems={gems}
            collection={collection}
            onOpenPack={handleOpenPack}
            onAddFreeGems={() => {
              setGems(prev => prev + GAME_CFG.FREE_GEM_GIFT)
              showToast(`💎 Đã nhận +${GAME_CFG.FREE_GEM_GIFT} Gems Quà Tặng Pharaoh!`)
            }}
            onInspectCard={setInspectedCard}
          />
        )}

        {activeTab === 'DECK' && (
          <DeckPage
            deckIds={deckIds}
            collection={collection}
            gems={gems}
            onUpdateDeck={setDeckIds}
            onCraftCard={handleCraftCard}
            onInspectCard={setInspectedCard}
          />
        )}
      </main>

      {/* Hộp thoại xem chi tiết thẻ bài */}
      <CardModal
        card={inspectedCard}
        ownedCount={inspectedCard ? collection[inspectedCard.id] || 0 : 0}
        onClose={() => setInspectedCard(null)}
      />

      {/* Hộp thoại Xuất / Nhập File Save (.json) */}
      <SaveModal
        isOpen={saveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        currentData={{
          version: 1,
          exportedAt: new Date().toISOString(),
          gems,
          wins,
          clearedStages,
          collection,
          deckIds
        }}
        onImportSave={handleImportSave}
        onResetSave={handleResetSave}
      />
    </div>
  )
}
