// ============================================================================
// HỘP THOẠI QUẢN LÝ DỮ LIỆU & XUẤT/NHẬP FILE SAVE .JSON (src/ui/SaveModal.tsx)
// Cho phép người chơi tải toàn bộ dữ liệu (Gems, Kho Bài, Bộ Bài, Tiến độ Cốt Truyện)
// về máy tính dưới dạng file .json hoặc nạp lại file save bất cứ lúc nào!
// ============================================================================

import React, { useRef, useState } from 'react'
import { Download, Upload, RotateCcw, X, CheckCircle2, HardDrive } from 'lucide-react'

export interface FullSavePayload {
  version: number
  exportedAt: string
  gems: number
  wins: number
  clearedStages: number[]
  collection: Record<string, number>
  deckIds: string[]
}

interface SaveModalProps {
  isOpen: boolean
  onClose: () => void
  currentData: FullSavePayload
  onImportSave: (payload: FullSavePayload) => void
  onResetSave: () => void
}

export const SaveModal: React.FC<SaveModalProps> = ({
  isOpen,
  onClose,
  currentData,
  onImportSave,
  onResetSave
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [statusMsg, setStatusMsg] = useState<string | null>(null)

  if (!isOpen) return null

  const handleExportJson = () => {
    const dataStr = JSON.stringify(currentData, null, 2)
    const blob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `yugioh-save-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setStatusMsg('✅ Đã tải file Save (.json) về máy tính của bạn!')
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'))
        if (typeof parsed.gems === 'number' && parsed.collection && Array.isArray(parsed.deckIds)) {
          onImportSave(parsed)
          setStatusMsg('🎉 Đã nạp thành công File Save vào game!')
        } else {
          setStatusMsg('⚠️ File JSON không đúng định dạng Save của Yu-Gi-Oh! H5.')
        }
      } catch {
        setStatusMsg('⚠️ Không thể đọc file JSON. Vui lòng kiểm tra lại!')
      }
    }
    reader.readAsText(file)
  }

  const uniqueCardsOwned = Object.keys(currentData.collection).filter(
    k => (currentData.collection[k] || 0) > 0
  ).length

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="max-w-md w-full pixel-box bg-amber-50 p-6 space-y-5 relative"
      >
        <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3">
          <h3 className="text-lg font-black text-slate-950 flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-rose-600" />
            <span>Quản Lý Dữ Liệu & File Save (.json)</span>
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded bg-rose-500 hover:bg-rose-400 border-2 border-slate-900 text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tóm tắt dữ liệu hiện tại */}
        <div className="p-3.5 rounded-lg bg-white border-2 border-slate-900 space-y-1.5 text-xs font-bold text-slate-800">
          <div className="text-[10px] font-black text-emerald-700 uppercase flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Đang Tự Động Lưu Trên Trình Duyệt (Auto-Save)
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div>💎 Gems: <strong className="text-slate-950">{currentData.gems.toLocaleString()}</strong></div>
            <div>🏆 Thắng: <strong className="text-slate-950">{currentData.wins} trận</strong></div>
            <div>🗺️ Cốt truyện: <strong className="text-rose-700">{currentData.clearedStages.length}/9 Ải</strong></div>
            <div>🃏 Kho bài: <strong className="text-purple-700">{uniqueCardsOwned} loại</strong></div>
          </div>
        </div>

        {statusMsg && (
          <div className="p-2.5 rounded-lg bg-yellow-200 border-2 border-slate-900 text-xs font-black text-slate-950">
            {statusMsg}
          </div>
        )}

        {/* Các nút Xuất / Nhập File JSON */}
        <div className="space-y-2.5">
          <button
            onClick={handleExportJson}
            className="w-full py-3 px-4 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs pixel-btn flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>📥 Xuất File Save Về Máy Tính (.json)</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-3 px-4 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs pixel-btn flex items-center justify-center gap-2"
          >
            <Upload className="w-4 h-4" />
            <span>📤 Nạp File Save Từ Máy Tính (.json)</span>
          </button>

          <button
            onClick={() => {
              onClose()
              onResetSave()
            }}
            className="w-full py-2.5 px-4 rounded-lg bg-rose-200 hover:bg-rose-300 text-rose-950 font-black text-xs border-2 border-slate-900 flex items-center justify-center gap-2 mt-2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đặt Lại Dữ Liệu Về Mặc Định Ban Đầu</span>
          </button>
        </div>
      </div>
    </div>
  )
}
