// ============================================================================
// TRANG ĐIỀU KHIỂN ĐẤU TRƯỜNG CHÍNH (src/pages/duel/DuelPage.tsx)
// Kết nối BotSelect (Chọn Boss), DuelBoard (Bàn Đấu), DuelLog (Nhật Ký) & AI
// ============================================================================

import React, { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import { AI_OPPONENTS, CARD_MAP, STARTER_DECK_IDS, FUSION_RECIPES, DUEL_FIELDS } from '../../db'
import { FusionRecipe } from '../../db/fusions'
import { GAME_CFG } from '../../cfg/gameCfg'
import {
  YugiohCard,
  FieldMonster,
  FieldSpellTrap,
  DuelPhase,
  OpponentAIProfile,
  DuelLogEntry,
  DuelFieldId
} from '../../types/game'
import { BotSelect } from './BotSelect'
import { DuelBoard } from './DuelBoard'
import { DuelLog } from './DuelLog'
import { GraveModal } from '../../ui/GraveModal'
import { sfx } from '../../utils/sfx'
import {
  shuffleCards,
  nextInstanceId,
  getRequiredTributes,
  isAttackResponseTrap
} from './duelLogic'
import { Trophy, Skull, Gem, RotateCcw } from 'lucide-react'

interface DuelPageProps {
  playerDeckIds: string[]
  clearedStages: number[]
  onWinDuel: (rewardGems: number, opponentName: string, rewardCardId?: string, stageNumber?: number) => void
  onInspectCard: (card: YugiohCard) => void
}

export const DuelPage: React.FC<DuelPageProps> = ({
  playerDeckIds,
  clearedStages,
  onWinDuel,
  onInspectCard
}) => {
  const [selectedOpponent, setSelectedOpponent] = useState<OpponentAIProfile>(AI_OPPONENTS[0])
  const [currentStageNumber, setCurrentStageNumber] = useState<number | undefined>(undefined)
  const [duelStarted, setDuelStarted] = useState(false)
  const [activeFieldId, setActiveFieldId] = useState<DuelFieldId>('MEADOW')

  // Trạng thái máu (LP) & lượt đấu
  const [playerLP, setPlayerLP] = useState(GAME_CFG.START_LP)
  const [aiLP, setAiLP] = useState(GAME_CFG.START_LP)
  const [turnNumber, setTurnNumber] = useState(1)
  const [turnOwner, setTurnOwner] = useState<'PLAYER' | 'AI'>('PLAYER')
  const [phase, setPhase] = useState<DuelPhase>('MAIN1')
  const [hasNormalSummoned, setHasNormalSummoned] = useState(false)
  const [winner, setWinner] = useState<'PLAYER' | 'AI' | null>(null)
  const [winReason, setWinReason] = useState('')

  // Sân & Bài của Người Chơi
  const [playerDeck, setPlayerDeck] = useState<YugiohCard[]>([])
  const [playerHand, setPlayerHand] = useState<YugiohCard[]>([])
  const [playerMonsters, setPlayerMonsters] = useState<(FieldMonster | null)[]>([null, null, null])
  const [playerBackrow, setPlayerBackrow] = useState<(FieldSpellTrap | null)[]>([null, null, null])
  const [playerGY, setPlayerGY] = useState<YugiohCard[]>([])

  // Sân & Bài của Đối Thủ AI
  const [aiDeck, setAiDeck] = useState<YugiohCard[]>([])
  const [aiHand, setAiHand] = useState<YugiohCard[]>([])
  const [aiMonsters, setAiMonsters] = useState<(FieldMonster | null)[]>([null, null, null])
  const [aiBackrow, setAiBackrow] = useState<(FieldSpellTrap | null)[]>([null, null, null])
  const [aiGY, setAiGY] = useState<YugiohCard[]>([])

  // Trạng thái tương tác
  const [selectedHandIndex, setSelectedHandIndex] = useState<number | null>(null)
  const [selectedAttackerSlot, setSelectedAttackerSlot] = useState<number | null>(null)
  const [bannerAlert, setBannerAlert] = useState<string | null>(null)
  const [logs, setLogs] = useState<DuelLogEntry[]>([])
  const [viewingGY, setViewingGY] = useState<'PLAYER' | 'AI' | null>(null)

  const aiRunningRef = useRef(false)

  const addLog = (actor: DuelLogEntry['actor'], text: string, type: DuelLogEntry['type'] = 'info') => {
    setLogs(prev => [
      {
        id: nextInstanceId('log'),
        turn: turnNumber,
        actor,
        text,
        type
      },
      ...prev.slice(0, 39)
    ])
  }

  const triggerBanner = (msg: string) => {
    setBannerAlert(msg)
    setTimeout(() => {
      setBannerAlert(prev => (prev === msg ? null : prev))
    }, 2200)
  }

  // Khởi tạo trận đấu mới
  const startNewDuel = (
    opp: OpponentAIProfile = selectedOpponent,
    stageNum?: number,
    stageFieldId?: DuelFieldId
  ) => {
    setCurrentStageNumber(stageNum)
    setActiveFieldId(stageFieldId || opp.fieldId || 'MEADOW')
    const validIds = playerDeckIds.length >= GAME_CFG.DECK_MIN_CARDS ? playerDeckIds : STARTER_DECK_IDS
    const pCards = shuffleCards(validIds.map(id => CARD_MAP[id]).filter(Boolean))
    const aCards = shuffleCards(opp.deckCardIds.map(id => CARD_MAP[id]).filter(Boolean))

    const pInitHand = pCards.slice(0, GAME_CFG.START_HAND_SIZE)
    const pRemainDeck = pCards.slice(GAME_CFG.START_HAND_SIZE)

    const aInitHand = aCards.slice(0, GAME_CFG.START_HAND_SIZE)
    const aRemainDeck = aCards.slice(GAME_CFG.START_HAND_SIZE)

    setPlayerLP(GAME_CFG.START_LP)
    setAiLP(GAME_CFG.START_LP)
    setTurnNumber(1)
    setTurnOwner('PLAYER')
    setPhase('MAIN1')
    setHasNormalSummoned(false)
    setWinner(null)
    setWinReason('')

    setPlayerDeck(pRemainDeck)
    setPlayerHand(pInitHand)
    setPlayerMonsters([null, null, null])
    setPlayerBackrow([null, null, null])
    setPlayerGY([])

    setAiDeck(aRemainDeck)
    setAiHand(aInitHand)
    setAiMonsters([null, null, null])
    setAiBackrow([null, null, null])
    setAiGY([])

    setSelectedHandIndex(null)
    setSelectedAttackerSlot(null)
    setDuelStarted(true)
    aiRunningRef.current = false

    setLogs([
      {
        id: nextInstanceId('log'),
        turn: 1,
        actor: 'SYSTEM',
        text: `⚔️ Bắt đầu trận đấu Speed Duel với ${opp.name}! "${opp.quoteStart}"`,
        type: 'info'
      }
    ])
    triggerBanner(`LƯỢT 1 - ĐẾN LƯỢT BẠN!`)
  }

  // Kiểm tra điều kiện Thắng / Thua khi LP về 0
  useEffect(() => {
    if (!duelStarted || winner) return
    if (aiLP <= 0) {
      setAiLP(0)
      setWinner('PLAYER')
      setWinReason(`Điểm gốc (LP) của ${selectedOpponent.name} đã về 0!`)
      addLog('SYSTEM', `🏆 CHIẾN THẮNG! Bạn đã đánh bại ${selectedOpponent.name} và nhận +${selectedOpponent.rewardGems} Gems!`, 'win')
      onWinDuel(selectedOpponent.rewardGems, selectedOpponent.name, selectedOpponent.rewardCardId, currentStageNumber)
      sfx.playVictory()
      confetti({ particleCount: 110, spread: 80, origin: { y: 0.6 } })
    } else if (playerLP <= 0) {
      setPlayerLP(0)
      setWinner('AI')
      setWinReason('Điểm gốc (LP) của bạn đã về 0!')
      sfx.playAttack()
      addLog('SYSTEM', `💀 THẤT BẠI! ${selectedOpponent.name} đã chiến thắng trận đấu.`, 'damage')
    }
  }, [playerLP, aiLP, duelStarted, winner])

  // Kích hoạt Hiệu ứng Quái thú khi vừa Triệu hồi
  const applyMonsterSummonEffect = (
    card: YugiohCard,
    isPlayer: boolean,
    pMons: (FieldMonster | null)[],
    aMons: (FieldMonster | null)[],
    pGY: YugiohCard[],
    aGY: YugiohCard[]
  ) => {
    const actorName = isPlayer ? 'Bạn' : selectedOpponent.name
    if (card.effectType === 'DESTROY_1_MONSTER_ON_SUMMON') {
      const targetList = isPlayer ? aMons : pMons
      const targetGY = isPlayer ? aGY : pGY
      let strongestIdx = -1
      let maxAtk = -1
      targetList.forEach((m, idx) => {
        if (m && m.currentAtk > maxAtk) {
          maxAtk = m.currentAtk
          strongestIdx = idx
        }
      })
      if (strongestIdx !== -1 && targetList[strongestIdx]) {
        const destroyed = targetList[strongestIdx]!
        targetGY.push(destroyed.card)
        targetList[strongestIdx] = null
        addLog(
          isPlayer ? 'PLAYER' : 'AI',
          `⚡ Hiệu ứng của [${card.vietnameseName}] tiêu diệt [${destroyed.card.vietnameseName}]!`,
          'spell'
        )
        triggerBanner(`⚡ ${card.vietnameseName} tiêu diệt ${destroyed.card.vietnameseName}!`)
      }
    } else if (card.effectType === 'BURN_500_ON_SUMMON' || card.id === 'winged-dragon-of-ra') {
      if (isPlayer) setAiLP(prev => Math.max(0, prev - 500))
      else setPlayerLP(prev => Math.max(0, prev - 500))
      addLog(
        isPlayer ? 'PLAYER' : 'AI',
        `🔥 Hiệu ứng của [${card.vietnameseName}] thiêu đốt 500 LP đối phương!`,
        'damage'
      )
    } else if (card.effectType === 'HEAL_800_ON_SUMMON') {
      if (isPlayer) setPlayerLP(prev => prev + 800)
      else setAiLP(prev => prev + 800)
      addLog(isPlayer ? 'PLAYER' : 'AI', `✨ Hiệu ứng của [${card.vietnameseName}] hồi +800 LP cho ${actorName}!`, 'spell')
    } else if (card.effectType === 'BOOST_DARK_ATK_300') {
      const allyList = isPlayer ? pMons : aMons
      allyList.forEach(m => {
        if (m && m.card.attribute === 'DARK') {
          m.currentAtk += 300
        }
      })
      addLog(isPlayer ? 'PLAYER' : 'AI', `🔮 [${card.vietnameseName}] tăng +300 ATK cho toàn bộ quái thú hệ DARK!`, 'spell')
    } else if (card.effectType === 'DRAW_1_ON_SUMMON') {
      if (isPlayer) {
        setPlayerDeck(prevDeck => {
          if (prevDeck.length === 0) return prevDeck
          const [drawn, ...rest] = prevDeck
          setPlayerHand(h => [...h, drawn])
          return rest
        })
      } else {
        setAiDeck(prevDeck => {
          if (prevDeck.length === 0) return prevDeck
          const [drawn, ...rest] = prevDeck
          setAiHand(h => [...h, drawn])
          return rest
        })
      }
      addLog(isPlayer ? 'PLAYER' : 'AI', `🎴 Hiệu ứng của [${card.vietnameseName}] giúp ${actorName} rút thêm 1 lá bài!`, 'spell')
    }
  }

  // Người chơi Triệu hồi Quái thú từ tay
  const handleSummonMonsterFromHand = (handIdx: number, position: 'ATK' | 'DEF') => {
    if (turnOwner !== 'PLAYER' || phase !== 'MAIN1' || winner) return
    const card = playerHand[handIdx]
    if (!card || card.category !== 'MONSTER') return

    if (hasNormalSummoned) {
      triggerBanner('⚠️ Bạn đã Triệu hồi thường trong lượt này rồi!')
      return
    }

    const level = card.level || 4
    const requiredTributes = getRequiredTributes(level)
    const currentMons = [...playerMonsters]
    const activeMonIndices = currentMons
      .map((m, idx) => (m ? idx : -1))
      .filter(idx => idx !== -1)

    if (activeMonIndices.length < requiredTributes) {
      triggerBanner(`⚠️ Cần ${requiredTributes} quái thú trên sân để Hiến tế cho [${card.vietnameseName}] (Lv.${level})!`)
      return
    }

    const nextGY = [...playerGY]
    if (requiredTributes > 0) {
      const sortedByWeakest = [...activeMonIndices].sort(
        (a, b) => (currentMons[a]?.currentAtk || 0) - (currentMons[b]?.currentAtk || 0)
      )
      const toTribute = sortedByWeakest.slice(0, requiredTributes)
      for (const slotIdx of toTribute) {
        if (currentMons[slotIdx]) {
          nextGY.push(currentMons[slotIdx]!.card)
          addLog('PLAYER', `🕯️ Hiến tế [${currentMons[slotIdx]!.card.vietnameseName}] để triệu hồi cấp cao!`, 'summon')
          currentMons[slotIdx] = null
        }
      }
    }

    const emptySlot = currentMons.findIndex(m => m === null)
    if (emptySlot === -1) {
      triggerBanner('⚠️ Sân Quái Thú của bạn đã đầy (3/3)!')
      return
    }

    currentMons[emptySlot] = {
      instanceId: nextInstanceId('pmon'),
      card,
      position,
      faceDown: false,
      currentAtk: card.atk || 0,
      currentDef: card.def || 0,
      hasAttackedThisTurn: false,
      justSummonedThisTurn: true,
      positionChangedThisTurn: false
    }

    const nextAiMons = [...aiMonsters]
    const nextAiGY = [...aiGY]

    applyMonsterSummonEffect(card, true, currentMons, nextAiMons, nextGY, nextAiGY)

    const nextHand = [...playerHand]
    nextHand.splice(handIdx, 1)

    setPlayerHand(nextHand)
    setPlayerMonsters(currentMons)
    setAiMonsters(nextAiMons)
    setPlayerGY(nextGY)
    setAiGY(nextAiGY)
    setHasNormalSummoned(true)
    setSelectedHandIndex(null)
    sfx.playSummon(level >= 5)

    addLog(
      'PLAYER',
      `✨ Triệu hồi [${card.vietnameseName}] (${position === 'ATK' ? `Công ${card.atk}` : `Thủ ${card.def}`})!`,
      'summon'
    )
  }

  // Kích hoạt bài Phép hoặc Bẫy chủ động
  const executeSpellOrTrapCard = (card: YugiohCard, isPlayer: boolean): boolean => {
    const actor = isPlayer ? 'PLAYER' : 'AI'
    const actorLabel = isPlayer ? 'Bạn' : selectedOpponent.name

    const pMons = [...playerMonsters]
    const aMons = [...aiMonsters]
    const pBack = [...playerBackrow]
    const aBack = [...aiBackrow]
    const pGY = [...playerGY]
    const aGY = [...aiGY]

    const enemyMons = isPlayer ? aMons : pMons
    const allyMons = isPlayer ? pMons : aMons
    const enemyBack = isPlayer ? aBack : pBack
    const enemyGY = isPlayer ? aGY : pGY
    const allyGY = isPlayer ? pGY : aGY

    switch (card.effectType) {
      case 'DESTROY_ALL_ENEMY_MONSTERS': {
        const hasEnemy = enemyMons.some(m => m !== null)
        if (!hasEnemy) {
          if (isPlayer) triggerBanner('⚠️ Đối phương không có quái thú nào để tiêu diệt!')
          return false
        }
        enemyMons.forEach((m, idx) => {
          if (m) {
            enemyGY.push(m.card)
            enemyMons[idx] = null
          }
        })
        addLog(actor, `⚡ [${card.vietnameseName}] giáng sấm sét quét sạch toàn bộ quái thú đối phương!`, 'spell')
        triggerBanner(`⚡ ${card.vietnameseName} quét sạch sân đối phương!`)
        break
      }

      case 'DESTROY_ALL_ENEMY_BACKROW': {
        const hasBack = enemyBack.some(b => b !== null)
        if (!hasBack) {
          if (isPlayer) triggerBanner('⚠️ Đối phương không có bài Phép/Bẫy úp nào!')
          return false
        }
        enemyBack.forEach((b, idx) => {
          if (b) {
            enemyGY.push(b.card)
            enemyBack[idx] = null
          }
        })
        addLog(actor, `🌪️ [${card.vietnameseName}] quét sạch toàn bộ bài Phép & Bẫy của đối phương!`, 'spell')
        triggerBanner(`🌪️ Quét sạch hàng Phép/Bẫy!`)
        break
      }

      case 'DRAW_2_CARDS': {
        if (isPlayer) {
          setPlayerDeck(prev => {
            const drawn = prev.slice(0, 2)
            setPlayerHand(h => [...h, ...drawn])
            return prev.slice(2)
          })
        } else {
          setAiDeck(prev => {
            const drawn = prev.slice(0, 2)
            setAiHand(h => [...h, ...drawn])
            return prev.slice(2)
          })
        }
        addLog(actor, `🏺 [${card.vietnameseName}] được kích hoạt: ${actorLabel} rút thêm 2 lá bài!`, 'spell')
        break
      }

      case 'REVIVE_STRONGEST_MONSTER':
      case 'TRAP_REVIVE_IN_ATK': {
        const emptySlot = allyMons.findIndex(m => m === null)
        if (emptySlot === -1) {
          if (isPlayer) triggerBanner('⚠️ Sân quái thú của bạn đã đầy!')
          return false
        }
        const combinedMonsters = [
          ...pGY.filter(c => c.category === 'MONSTER'),
          ...(card.effectType === 'REVIVE_STRONGEST_MONSTER' ? aGY.filter(c => c.category === 'MONSTER') : [])
        ]
        if (combinedMonsters.length === 0) {
          if (isPlayer) triggerBanner('⚠️ Chưa có quái thú nào trong Mộ bài để hồi sinh!')
          return false
        }
        combinedMonsters.sort((a, b) => (b.atk || 0) - (a.atk || 0))
        const targetCard = combinedMonsters[0]

        const pIdx = pGY.findIndex(c => c.id === targetCard.id)
        if (pIdx !== -1) pGY.splice(pIdx, 1)
        else {
          const aIdx = aGY.findIndex(c => c.id === targetCard.id)
          if (aIdx !== -1) aGY.splice(aIdx, 1)
        }

        allyMons[emptySlot] = {
          instanceId: nextInstanceId('revive'),
          card: targetCard,
          position: 'ATK',
          faceDown: false,
          currentAtk: targetCard.atk || 0,
          currentDef: targetCard.def || 0,
          hasAttackedThisTurn: false,
          justSummonedThisTurn: true,
          positionChangedThisTurn: false
        }
        addLog(actor, `☦️ [${card.vietnameseName}] hồi sinh [${targetCard.vietnameseName}] (ATK ${targetCard.atk}) từ Mộ bài!`, 'spell')
        triggerBanner(`☦️ Hồi sinh ${targetCard.vietnameseName}!`)
        break
      }

      case 'BOOST_ALLY_ATK_700':
      case 'BOOST_ALLY_ATK_1000': {
        if (card.id === 'the-seal-of-orichalcos') {
          setActiveFieldId('ORICHALCOS')
          addLog(actor, `🟢 PHONG ẤN ORICHALCOS GIẢNG LÂM! Toàn bộ quái thú nhận +500 ATK từ vòng tròn Orichalcos!`, 'spell')
          triggerBanner(`🟢 PHONG ẤN ORICHALCOS (+500 ATK)!`)
          break
        }
        const boost = card.effectType === 'BOOST_ALLY_ATK_1000' ? 1000 : 700
        let bestMon: FieldMonster | null = null
        allyMons.forEach(m => {
          if (m && (!bestMon || m.currentAtk > bestMon.currentAtk)) {
            bestMon = m
          }
        })
        if (!bestMon) {
          if (isPlayer) triggerBanner('⚠️ Bạn cần có ít nhất 1 quái thú trên sân để trang bị!')
          return false
        }
        ;(bestMon as FieldMonster).currentAtk += boost
        ;(bestMon as FieldMonster).currentDef += boost
        addLog(
          actor,
          `⚔️ Trang bị [${card.vietnameseName}] cho [${(bestMon as FieldMonster).card.vietnameseName}] (+${boost} ATK)!`,
          'spell'
        )
        triggerBanner(`⚔️ +${boost} ATK cho ${(bestMon as FieldMonster).card.vietnameseName}!`)
        break
      }

      case 'HEAL_LP_1000': {
        if (isPlayer) setPlayerLP(prev => prev + 1000)
        else setAiLP(prev => prev + 1000)
        addLog(actor, `💚 [${card.vietnameseName}] hồi phục +1000 LP cho ${actorLabel}!`, 'spell')
        break
      }

      case 'BURN_LP_800': {
        if (isPlayer) setAiLP(prev => Math.max(0, prev - 800))
        else setPlayerLP(prev => Math.max(0, prev - 800))
        addLog(actor, `🔥 [${card.vietnameseName}] thiêu đốt 800 LP của đối phương!`, 'damage')
        break
      }

      case 'CHANGE_ENEMY_TO_DEF': {
        const hasEnemy = enemyMons.some(m => m !== null)
        if (!hasEnemy) {
          if (isPlayer) triggerBanner('⚠️ Đối phương không có quái thú trên sân!')
          return false
        }
        enemyMons.forEach(m => {
          if (m) {
            m.position = 'DEF'
            m.currentDef = Math.max(0, m.currentDef - 500)
          }
        })
        addLog(actor, `🎮 [${card.vietnameseName}] ép toàn bộ quái thú đối phương xoay sang thế Phòng Thủ!`, 'spell')
        break
      }

      case 'STEAL_OR_WEAKEN_ENEMY': {
        let strongest: FieldMonster | null = null
        enemyMons.forEach(m => {
          if (m && (!strongest || m.currentAtk > strongest.currentAtk)) {
            strongest = m
          }
        })
        if (!strongest) {
          if (isPlayer) triggerBanner('⚠️ Đối phương không có quái thú trên sân!')
          return false
        }
        ;(strongest as FieldMonster).currentAtk = Math.floor((strongest as FieldMonster).currentAtk / 2)
        addLog(
          actor,
          `📉 [${card.vietnameseName}] làm giảm một nửa sức công của [${(strongest as FieldMonster).card.vietnameseName}] xuống ${(strongest as FieldMonster).currentAtk} ATK!`,
          'spell'
        )
        break
      }

      default:
        return false
    }

    allyGY.push(card)
    sfx.playMagic()
    setPlayerMonsters(pMons)
    setAiMonsters(aMons)
    setPlayerBackrow(pBack)
    setAiBackrow(aBack)
    setPlayerGY(pGY)
    setAiGY(aGY)
    return true
  }

  const handleActivateSpellFromHand = (handIdx: number) => {
    if (turnOwner !== 'PLAYER' || phase !== 'MAIN1' || winner) return
    const card = playerHand[handIdx]
    if (!card || card.category !== 'SPELL') return

    const ok = executeSpellOrTrapCard(card, true)
    if (ok) {
      setPlayerHand(prev => prev.filter((_, idx) => idx !== handIdx))
      setSelectedHandIndex(null)
    }
  }

  const handleSetSpellTrapFromHand = (handIdx: number) => {
    if (turnOwner !== 'PLAYER' || phase !== 'MAIN1' || winner) return
    const card = playerHand[handIdx]
    if (!card || (card.category !== 'SPELL' && card.category !== 'TRAP')) return

    const emptySlot = playerBackrow.findIndex(b => b === null)
    if (emptySlot === -1) {
      triggerBanner('⚠️ Hàng Phép & Bẫy của bạn đã đầy (3/3)!')
      return
    }

    const nextBack = [...playerBackrow]
    nextBack[emptySlot] = {
      instanceId: nextInstanceId('pback'),
      card,
      faceDown: true,
      setTurn: turnNumber
    }

    setPlayerBackrow(nextBack)
    setPlayerHand(prev => prev.filter((_, idx) => idx !== handIdx))
    setSelectedHandIndex(null)
    addLog('PLAYER', `🪤 Úp 1 thẻ bài [${card.category === 'TRAP' ? 'Bẫy' : 'Phép'}] xuống sân.`, 'trap')
  }

  const handleActivateSetBackrow = (slotIdx: number) => {
    if (turnOwner !== 'PLAYER' || phase !== 'MAIN1' || winner) return
    const item = playerBackrow[slotIdx]
    if (!item) return

    if (item.card.category === 'SPELL' || item.card.effectType === 'TRAP_REVIVE_IN_ATK') {
      const ok = executeSpellOrTrapCard(item.card, true)
      if (ok) {
        setPlayerBackrow(prev => prev.map((b, i) => (i === slotIdx ? null : b)))
      }
    } else {
      triggerBanner('💡 Lá bài Bẫy này sẽ TỰ ĐỘNG kích hoạt phản đòn khi đối phương tấn công bạn!')
    }
  }

  const handleToggleMonsterPosition = (slotIdx: number) => {
    if (turnOwner !== 'PLAYER' || phase !== 'MAIN1' || winner) return
    const mon = playerMonsters[slotIdx]
    if (!mon) return
    if (mon.justSummonedThisTurn || mon.positionChangedThisTurn) {
      triggerBanner('⚠️ Quái thú vừa triệu hồi hoặc đã đổi thế trong lượt này không thể đổi tiếp!')
      return
    }
    const nextPos = mon.position === 'ATK' ? 'DEF' : 'ATK'
    setPlayerMonsters(prev =>
      prev.map((m, idx) =>
        idx === slotIdx && m
          ? { ...m, position: nextPos, positionChangedThisTurn: true }
          : m
      )
    )
    addLog('PLAYER', `🔄 Chuyển [${mon.card.vietnameseName}] sang thế ${nextPos === 'ATK' ? 'Tấn Công' : 'Phòng Thủ'}.`, 'info')
  }

  // Xử lý giao tranh & tự động kích hoạt Bẫy phản đòn
  const resolveAttack = (
    attackerIsPlayer: boolean,
    attackerSlot: number,
    targetSlot: number | 'DIRECT'
  ) => {
    const pMons = [...playerMonsters]
    const aMons = [...aiMonsters]
    const pBack = [...playerBackrow]
    const aBack = [...aiBackrow]
    const pGY = [...playerGY]
    const aGY = [...aiGY]

    const atkList = attackerIsPlayer ? pMons : aMons
    const defList = attackerIsPlayer ? aMons : pMons
    const defBack = attackerIsPlayer ? aBack : pBack
    const atkGY = attackerIsPlayer ? pGY : aGY
    const defGY = attackerIsPlayer ? aGY : pGY

    const attacker = atkList[attackerSlot]
    if (!attacker || attacker.position !== 'ATK' || attacker.hasAttackedThisTurn) return
    attacker.hasAttackedThisTurn = true

    const attackerImmuneToTrap = attacker.card.effectType === 'CANNOT_BE_DESTROYED_BY_TRAP'

    // 1. Kiểm tra Bẫy phản đòn của bên phòng thủ
    const trapSlotIdx = defBack.findIndex(b => b !== null && isAttackResponseTrap(b.card))

    if (trapSlotIdx !== -1 && defBack[trapSlotIdx]) {
      const trapCard = defBack[trapSlotIdx]!.card
      defBack[trapSlotIdx] = null
      defGY.push(trapCard)

      const defenderActor = attackerIsPlayer ? 'AI' : 'PLAYER'
      const defenderName = attackerIsPlayer ? selectedOpponent.name : 'Bạn'

      if (trapCard.effectType === 'TRAP_DESTROY_ALL_ATTACKERS') {
        if (attackerImmuneToTrap) {
          addLog(
            defenderActor,
            `🛡️ ${defenderName} lật bẫy [${trapCard.vietnameseName}], nhưng [${attacker.card.vietnameseName}] miễn nhiễm với bài Bẫy!`,
            'trap'
          )
        } else {
          atkList.forEach((m, idx) => {
            if (m && m.position === 'ATK') {
              atkGY.push(m.card)
              atkList[idx] = null
            }
          })
          addLog(
            defenderActor,
            `🪤 BẪY KÍCH HOẠT! ${defenderName} lật [${trapCard.vietnameseName}] tiêu diệt toàn bộ quái thú tấn công!`,
            'trap'
          )
          triggerBanner(`🪤 BẪY: ${trapCard.vietnameseName}!`)
          setPlayerMonsters(pMons)
          setAiMonsters(aMons)
          setPlayerBackrow(pBack)
          setAiBackrow(aBack)
          setPlayerGY(pGY)
          setAiGY(aGY)
          return
        }
      } else if (trapCard.effectType === 'TRAP_REFLECT_ATTACK_DAMAGE') {
        const reflectDmg = attacker.currentAtk
        if (attackerIsPlayer) setPlayerLP(prev => Math.max(0, prev - reflectDmg))
        else setAiLP(prev => Math.max(0, prev - reflectDmg))
        addLog(
          defenderActor,
          `🪤 BẪY KÍCH HOẠT! [${trapCard.vietnameseName}] chặn đòn đánh và phản ngược ${reflectDmg} sát thương!`,
          'trap'
        )
        triggerBanner(`🪤 ${trapCard.vietnameseName} phản ${reflectDmg} sát thương!`)
        setPlayerMonsters(pMons)
        setAiMonsters(aMons)
        setPlayerBackrow(pBack)
        setAiBackrow(aBack)
        setPlayerGY(pGY)
        setAiGY(aGY)
        return
      } else if (trapCard.effectType === 'TRAP_DESTROY_ATTACKER') {
        if (attackerImmuneToTrap) {
          addLog(
            defenderActor,
            `🛡️ [${trapCard.vietnameseName}] bị vô hiệu bởi hiệu ứng miễn nhiễm Bẫy của [${attacker.card.vietnameseName}]!`,
            'trap'
          )
        } else {
          atkGY.push(attacker.card)
          atkList[attackerSlot] = null
          addLog(
            defenderActor,
            `🪤 BẪY KÍCH HOẠT! [${trapCard.vietnameseName}] tiêu diệt gọn [${attacker.card.vietnameseName}]!`,
            'trap'
          )
          triggerBanner(`🪤 ${trapCard.vietnameseName} phá hủy ${attacker.card.vietnameseName}!`)
          setPlayerMonsters(pMons)
          setAiMonsters(aMons)
          setPlayerBackrow(pBack)
          setAiBackrow(aBack)
          setPlayerGY(pGY)
          setAiGY(aGY)
          return
        }
      } else if (trapCard.effectType === 'TRAP_NEGATE_AND_HEAL_1000') {
        const healAmt = attacker.currentAtk
        if (attackerIsPlayer) setAiLP(prev => prev + healAmt)
        else setPlayerLP(prev => prev + healAmt)
        addLog(
          defenderActor,
          `🪤 BẪY KÍCH HOẠT! [${trapCard.vietnameseName}] vô hiệu đòn tấn công và hồi +${healAmt} LP cho ${defenderName}!`,
          'trap'
        )
        triggerBanner(`🪤 ${trapCard.vietnameseName} hồi +${healAmt} LP!`)
        setPlayerMonsters(pMons)
        setAiMonsters(aMons)
        setPlayerBackrow(pBack)
        setAiBackrow(aBack)
        setPlayerGY(pGY)
        setAiGY(aGY)
        return
      }
    }

    // 2. Tính toán sát thương chiến đấu thông thường (Có cộng Bonus Môi Trường Sân Đấu)
    sfx.playAttack()
    const fieldBonusFn = (DUEL_FIELDS[activeFieldId] || DUEL_FIELDS.MEADOW).atkBonusFn
    const atkBonus = fieldBonusFn(attacker.card)
    const effectiveAttackerAtk = attacker.currentAtk + atkBonus

    const actor = attackerIsPlayer ? 'PLAYER' : 'AI'
    if (targetSlot === 'DIRECT') {
      const dmg = effectiveAttackerAtk
      if (attackerIsPlayer) setAiLP(prev => Math.max(0, prev - dmg))
      else setPlayerLP(prev => Math.max(0, prev - dmg))
      addLog(
        actor,
        `⚔️ [${attacker.card.vietnameseName}] tấn công trực diện gây ${dmg} sát thương!`,
        'attack'
      )
      triggerBanner(`💥 Tấn công trực diện: -${dmg} LP!`)
    } else {
      const target = defList[targetSlot]
      if (!target) return
      const targetBonus = fieldBonusFn(target.card)
      const effectiveTargetAtk = target.currentAtk + targetBonus
      const effectiveTargetDef = target.currentDef + targetBonus

      if (target.position === 'ATK') {
        if (effectiveAttackerAtk > effectiveTargetAtk) {
          const diff = effectiveAttackerAtk - effectiveTargetAtk
          defGY.push(target.card)
          defList[targetSlot] = null
          if (attackerIsPlayer) setAiLP(prev => Math.max(0, prev - diff))
          else setPlayerLP(prev => Math.max(0, prev - diff))
          addLog(
            actor,
            `⚔️ [${attacker.card.vietnameseName}] (${effectiveAttackerAtk}) đánh bại [${target.card.vietnameseName}] (${effectiveTargetAtk}), gây ${diff} sát thương!`,
            'attack'
          )
        } else if (effectiveAttackerAtk === effectiveTargetAtk) {
          atkGY.push(attacker.card)
          defGY.push(target.card)
          atkList[attackerSlot] = null
          defList[targetSlot] = null
          addLog(
            actor,
            `💥 [${attacker.card.vietnameseName}] và [${target.card.vietnameseName}] đồng quy vu tận (cùng ${effectiveAttackerAtk} ATK)!`,
            'attack'
          )
        } else {
          const recoil = effectiveTargetAtk - effectiveAttackerAtk
          atkGY.push(attacker.card)
          atkList[attackerSlot] = null
          if (attackerIsPlayer) setPlayerLP(prev => Math.max(0, prev - recoil))
          else setAiLP(prev => Math.max(0, prev - recoil))
          addLog(
            actor,
            `🛡️ [${attacker.card.vietnameseName}] tự hủy khi đâm vào [${target.card.vietnameseName}] (${effectiveTargetAtk} ATK), chịu ${recoil} sát thương phản lực!`,
            'damage'
          )
        }
      } else {
        if (effectiveAttackerAtk > effectiveTargetDef) {
          defGY.push(target.card)
          defList[targetSlot] = null
          const hasPiercing = attacker.card.effectType === 'PIERCING_DAMAGE'
          if (hasPiercing) {
            const pierceDmg = effectiveAttackerAtk - effectiveTargetDef
            if (attackerIsPlayer) setAiLP(prev => Math.max(0, prev - pierceDmg))
            else setPlayerLP(prev => Math.max(0, prev - pierceDmg))
            addLog(
              actor,
              `突き [${attacker.card.vietnameseName}] xuyên thủng giáp của [${target.card.vietnameseName}] và gây ${pierceDmg} sát thương xuyên phá!`,
              'attack'
            )
          } else {
            addLog(
              actor,
              `⚔️ [${attacker.card.vietnameseName}] phá vỡ phòng thủ của [${target.card.vietnameseName}] (${effectiveTargetDef} DEF)!`,
              'attack'
            )
          }
        } else if (effectiveAttackerAtk < effectiveTargetDef) {
          const recoil = effectiveTargetDef - effectiveAttackerAtk
          if (attackerIsPlayer) setPlayerLP(prev => Math.max(0, prev - recoil))
          else setAiLP(prev => Math.max(0, prev - recoil))
          addLog(
            actor,
            `🛡️ Bức tường [${target.card.vietnameseName}] (${effectiveTargetDef} DEF) bật ngược [${attacker.card.vietnameseName}], gây ${recoil} sát thương!`,
            'damage'
          )
        } else {
          addLog(
            actor,
            `🛡️ [${attacker.card.vietnameseName}] không thể xuyên qua [${target.card.vietnameseName}] (${effectiveTargetDef} DEF).`,
            'info'
          )
        }
      }
    }

    setPlayerMonsters(pMons)
    setAiMonsters(aMons)
    setPlayerBackrow(pBack)
    setAiBackrow(aBack)
    setPlayerGY(pGY)
    setAiGY(aGY)
    setSelectedAttackerSlot(null)
  }

  const enterBattlePhase = () => {
    if (turnOwner !== 'PLAYER' || winner) return
    if (turnNumber === 1) {
      triggerBanner('⚠️ Luật Yu-Gi-Oh!: Người đi lượt đầu tiên (Turn 1) chưa được tấn công!')
      return
    }
    setSelectedHandIndex(null)
    setPhase('BATTLE')
    triggerBanner('⚔️ BATTLE PHASE - Chọn quái thú để tấn công!')
  }

  const endPlayerTurn = () => {
    if (turnOwner !== 'PLAYER' || winner) return
    setSelectedHandIndex(null)
    setSelectedAttackerSlot(null)
    setPhase('END')

    const nextTurn = turnNumber + 1
    setTurnNumber(nextTurn)
    setTurnOwner('AI')
    setPhase('DRAW')
    triggerBanner(`LƯỢT ${nextTurn} - LƯỢT CỦA ${selectedOpponent.name.toUpperCase()}`)
  }

  // Trí tuệ nhân tạo (AI) tự động đánh trong lượt của Boss
  useEffect(() => {
    if (!duelStarted || winner || turnOwner !== 'AI' || aiRunningRef.current) return
    aiRunningRef.current = true

    const runAiSequence = async () => {
      const wait = (ms: number) => new Promise(res => setTimeout(res, ms))
      await wait(900)

      let currentAiHand = [...aiHand]
      let currentAiDeck = [...aiDeck]
      if (currentAiDeck.length > 0) {
        const [drawn, ...rest] = currentAiDeck
        currentAiHand.push(drawn)
        currentAiDeck = rest
        setAiDeck(currentAiDeck)
        setAiHand(currentAiHand)
        addLog('AI', `🎴 ${selectedOpponent.name} rút 1 lá bài.`, 'info')
      }

      setPhase('MAIN1')
      await wait(950)

      let currentAiMons = aiMonsters.map(m =>
        m ? { ...m, hasAttackedThisTurn: false, justSummonedThisTurn: false, positionChangedThisTurn: false } : null
      )
      let currentPlayerMons = [...playerMonsters]
      let currentAiBack = [...aiBackrow]
      let currentPlayerBack = [...playerBackrow]
      let currentAiGY = [...aiGY]
      let currentPlayerGY = [...playerGY]

      // AI dùng bài Phép & úp bài Bẫy
      for (let i = currentAiHand.length - 1; i >= 0; i--) {
        const card = currentAiHand[i]
        if (!card) continue

        if (card.category === 'SPELL') {
          const playerHasMonsters = currentPlayerMons.some(m => m !== null)
          const playerHasBackrow = currentPlayerBack.some(b => b !== null)
          const aiHasMonsters = currentAiMons.some(m => m !== null)

          let shouldCast = false
          if (card.effectType === 'DRAW_2_CARDS' || card.effectType === 'BURN_LP_800' || card.effectType === 'HEAL_LP_1000') {
            shouldCast = true
          } else if (card.effectType === 'DESTROY_ALL_ENEMY_MONSTERS' && playerHasMonsters) {
            shouldCast = true
          } else if (card.effectType === 'DESTROY_ALL_ENEMY_BACKROW' && playerHasBackrow) {
            shouldCast = true
          } else if ((card.effectType === 'CHANGE_ENEMY_TO_DEF' || card.effectType === 'STEAL_OR_WEAKEN_ENEMY') && playerHasMonsters) {
            shouldCast = true
          } else if ((card.effectType === 'BOOST_ALLY_ATK_700' || card.effectType === 'BOOST_ALLY_ATK_1000') && aiHasMonsters) {
            shouldCast = true
          } else if (
            card.effectType === 'REVIVE_STRONGEST_MONSTER' &&
            currentAiMons.some(m => m === null) &&
            (currentAiGY.some(c => c.category === 'MONSTER') || currentPlayerGY.some(c => c.category === 'MONSTER'))
          ) {
            shouldCast = true
          }

          if (shouldCast) {
            currentAiHand.splice(i, 1)
            setAiHand([...currentAiHand])

            if (card.effectType === 'DRAW_2_CARDS') {
              const drawn = currentAiDeck.slice(0, 2)
              currentAiHand.push(...drawn)
              currentAiDeck = currentAiDeck.slice(2)
              setAiDeck([...currentAiDeck])
              setAiHand([...currentAiHand])
              addLog('AI', `🏺 ${selectedOpponent.name} kích hoạt [${card.vietnameseName}] rút 2 lá bài!`, 'spell')
            } else if (card.effectType === 'DESTROY_ALL_ENEMY_MONSTERS') {
              currentPlayerMons.forEach((m, idx) => {
                if (m) {
                  currentPlayerGY.push(m.card)
                  currentPlayerMons[idx] = null
                }
              })
              addLog('AI', `⚡ ${selectedOpponent.name} kích hoạt [${card.vietnameseName}] hủy diệt toàn bộ quái thú của bạn!`, 'spell')
              triggerBanner(`⚡ ${selectedOpponent.name} dùng ${card.vietnameseName}!`)
            } else if (card.effectType === 'DESTROY_ALL_ENEMY_BACKROW') {
              currentPlayerBack.forEach((b, idx) => {
                if (b) {
                  currentPlayerGY.push(b.card)
                  currentPlayerBack[idx] = null
                }
              })
              addLog('AI', `🌪️ ${selectedOpponent.name} dùng [${card.vietnameseName}] quét sạch hàng Phép/Bẫy của bạn!`, 'spell')
            } else if (card.effectType === 'BURN_LP_800') {
              setPlayerLP(prev => Math.max(0, prev - 800))
              addLog('AI', `🔥 ${selectedOpponent.name} dùng [${card.vietnameseName}] gây 800 sát thương!`, 'damage')
            } else if (card.effectType === 'HEAL_LP_1000') {
              setAiLP(prev => prev + 1000)
              addLog('AI', `💚 ${selectedOpponent.name} dùng [${card.vietnameseName}] hồi +1000 LP!`, 'spell')
            } else if (card.effectType === 'CHANGE_ENEMY_TO_DEF') {
              currentPlayerMons.forEach(m => {
                if (m) {
                  m.position = 'DEF'
                  m.currentDef = Math.max(0, m.currentDef - 500)
                }
              })
              addLog('AI', `🎮 ${selectedOpponent.name} dùng [${card.vietnameseName}] ép quái thú của bạn về thế Thủ!`, 'spell')
            } else if (card.effectType === 'STEAL_OR_WEAKEN_ENEMY') {
              let strongest: FieldMonster | null = null
              currentPlayerMons.forEach(m => {
                if (m && (!strongest || m.currentAtk > strongest.currentAtk)) strongest = m
              })
              if (strongest) {
                ;(strongest as FieldMonster).currentAtk = Math.floor((strongest as FieldMonster).currentAtk / 2)
                addLog('AI', `📉 ${selectedOpponent.name} dùng [${card.vietnameseName}] chia đôi ATK của [${(strongest as FieldMonster).card.vietnameseName}]!`, 'spell')
              }
            } else if (card.effectType === 'REVIVE_STRONGEST_MONSTER') {
              const slot = currentAiMons.findIndex(m => m === null)
              const pool = [
                ...currentAiGY.filter(c => c.category === 'MONSTER'),
                ...currentPlayerGY.filter(c => c.category === 'MONSTER')
              ].sort((a, b) => (b.atk || 0) - (a.atk || 0))
              if (slot !== -1 && pool.length > 0) {
                const revived = pool[0]
                const aIdx = currentAiGY.findIndex(c => c.id === revived.id)
                if (aIdx !== -1) currentAiGY.splice(aIdx, 1)
                else {
                  const pIdx = currentPlayerGY.findIndex(c => c.id === revived.id)
                  if (pIdx !== -1) currentPlayerGY.splice(pIdx, 1)
                }
                currentAiMons[slot] = {
                  instanceId: nextInstanceId('aimon'),
                  card: revived,
                  position: 'ATK',
                  faceDown: false,
                  currentAtk: revived.atk || 0,
                  currentDef: revived.def || 0,
                  hasAttackedThisTurn: false,
                  justSummonedThisTurn: true,
                  positionChangedThisTurn: false
                }
                addLog('AI', `☦️ ${selectedOpponent.name} dùng [${card.vietnameseName}] hồi sinh [${revived.vietnameseName}]!`, 'summon')
              }
            }

            currentAiGY.push(card)
            setPlayerMonsters([...currentPlayerMons])
            setAiMonsters([...currentAiMons])
            setPlayerBackrow([...currentPlayerBack])
            setPlayerGY([...currentPlayerGY])
            setAiGY([...currentAiGY])
            await wait(800)
          }
        } else if (card.category === 'TRAP') {
          const emptyBackSlot = currentAiBack.findIndex(b => b === null)
          if (emptyBackSlot !== -1) {
            currentAiBack[emptyBackSlot] = {
              instanceId: nextInstanceId('aiback'),
              card,
              faceDown: true,
              setTurn: turnNumber
            }
            currentAiHand.splice(i, 1)
            setAiHand([...currentAiHand])
            setAiBackrow([...currentAiBack])
            addLog('AI', `🪤 ${selectedOpponent.name} úp 1 thẻ bài xuống hàng Phép/Bẫy.`, 'trap')
            await wait(600)
          }
        }
      }

      // AI Triệu hồi Quái thú
      const activeAiIndices = currentAiMons.map((m, idx) => (m ? idx : -1)).filter(idx => idx !== -1)
      const summonCandidates = currentAiHand
        .map((c, idx) => ({ card: c, idx }))
        .filter(({ card }) => {
          if (card.category !== 'MONSTER') return false
          const req = getRequiredTributes(card.level || 4)
          if (activeAiIndices.length < req) return false
          if (req === 0 && activeAiIndices.length >= 3) return false
          return true
        })
        .sort((a, b) => (b.card.atk || 0) - (a.card.atk || 0))

      if (summonCandidates.length > 0) {
        const chosen = summonCandidates[0]
        const req = getRequiredTributes(chosen.card.level || 4)

        let allowTribute = true
        if (req > 0) {
          const sortedWeak = [...activeAiIndices].sort(
            (a, b) => (currentAiMons[a]?.currentAtk || 0) - (currentAiMons[b]?.currentAtk || 0)
          )
          const toSac = sortedWeak.slice(0, req)
          const maxSacAtk = Math.max(...toSac.map(s => currentAiMons[s]?.currentAtk || 0))
          if ((chosen.card.atk || 0) <= maxSacAtk) {
            allowTribute = false
          } else {
            toSac.forEach(s => {
              if (currentAiMons[s]) {
                currentAiGY.push(currentAiMons[s]!.card)
                currentAiMons[s] = null
              }
            })
          }
        }

        if (allowTribute) {
          const slot = currentAiMons.findIndex(m => m === null)
          if (slot !== -1) {
            const strongestPlayerAtk = Math.max(
              0,
              ...currentPlayerMons.map(m => (m && m.position === 'ATK' ? m.currentAtk : 0))
            )
            const summonPos: 'ATK' | 'DEF' =
              (chosen.card.atk || 0) < strongestPlayerAtk && (chosen.card.def || 0) > (chosen.card.atk || 0)
                ? 'DEF'
                : 'ATK'

            currentAiMons[slot] = {
              instanceId: nextInstanceId('aimon'),
              card: chosen.card,
              position: summonPos,
              faceDown: false,
              currentAtk: chosen.card.atk || 0,
              currentDef: chosen.card.def || 0,
              hasAttackedThisTurn: false,
              justSummonedThisTurn: true,
              positionChangedThisTurn: false
            }

            currentAiHand.splice(chosen.idx, 1)
            applyMonsterSummonEffect(
              chosen.card,
              false,
              currentPlayerMons,
              currentAiMons,
              currentPlayerGY,
              currentAiGY
            )

            setAiHand([...currentAiHand])
            setAiMonsters([...currentAiMons])
            setPlayerMonsters([...currentPlayerMons])
            setAiGY([...currentAiGY])
            setPlayerGY([...currentPlayerGY])

            addLog(
              'AI',
              `✨ ${selectedOpponent.name} triệu hồi [${chosen.card.vietnameseName}] (${
                summonPos === 'ATK' ? `ATK ${chosen.card.atk}` : `DEF ${chosen.card.def}`
              })!`,
              'summon'
            )
            triggerBanner(`${selectedOpponent.name} triệu hồi ${chosen.card.vietnameseName}!`)
            await wait(950)
          }
        }
      }

      // AI dùng bài Phép Trang Bị sau khi triệu hồi
      for (let i = currentAiHand.length - 1; i >= 0; i--) {
        const card = currentAiHand[i]
        if (
          card &&
          card.category === 'SPELL' &&
          (card.effectType === 'BOOST_ALLY_ATK_700' || card.effectType === 'BOOST_ALLY_ATK_1000')
        ) {
          let bestMon: FieldMonster | null = null
          currentAiMons.forEach(m => {
            if (m && (!bestMon || m.currentAtk > bestMon.currentAtk)) bestMon = m
          })
          if (bestMon) {
            const boost = card.effectType === 'BOOST_ALLY_ATK_1000' ? 1000 : 700
            ;(bestMon as FieldMonster).currentAtk += boost
            ;(bestMon as FieldMonster).currentDef += boost
            currentAiHand.splice(i, 1)
            currentAiGY.push(card)
            setAiHand([...currentAiHand])
            setAiMonsters([...currentAiMons])
            setAiGY([...currentAiGY])
            addLog('AI', `⚔️ ${selectedOpponent.name} trang bị [${card.vietnameseName}] (+${boost} ATK)!`, 'spell')
            await wait(700)
          }
        }
      }

      // AI Battle Phase
      setPhase('BATTLE')
      await wait(750)

      for (let slotIdx = 0; slotIdx < 3; slotIdx++) {
        const attacker = currentAiMons[slotIdx]
        if (!attacker || attacker.position !== 'ATK') continue

        const pActiveSlots = currentPlayerMons
          .map((m, idx) => (m ? { mon: m, idx } : null))
          .filter((x): x is { mon: FieldMonster; idx: number } => x !== null)

        if (pActiveSlots.length === 0) {
          const pTrapIdx = currentPlayerBack.findIndex(b => b !== null && isAttackResponseTrap(b.card))

          if (pTrapIdx !== -1 && currentPlayerBack[pTrapIdx]) {
            const trap = currentPlayerBack[pTrapIdx]!.card
            currentPlayerBack[pTrapIdx] = null
            currentPlayerGY.push(trap)
            const immune = attacker.card.effectType === 'CANNOT_BE_DESTROYED_BY_TRAP'

            if (trap.effectType === 'TRAP_DESTROY_ALL_ATTACKERS' && !immune) {
              currentAiMons.forEach((m, idx) => {
                if (m && m.position === 'ATK') {
                  currentAiGY.push(m.card)
                  currentAiMons[idx] = null
                }
              })
              addLog('PLAYER', `🪤 BẪY CỦA BẠN KÍCH HOẠT: [${trap.vietnameseName}] quét sạch toàn bộ quái thú tấn công của ${selectedOpponent.name}!`, 'trap')
              triggerBanner(`🪤 Bẫy ${trap.vietnameseName} tiêu diệt sạch quân địch!`)
            } else if (trap.effectType === 'TRAP_REFLECT_ATTACK_DAMAGE') {
              const dmg = attacker.currentAtk
              setAiLP(prev => Math.max(0, prev - dmg))
              addLog('PLAYER', `🪤 BẪY KÍCH HOẠT: [${trap.vietnameseName}] bắn ngược ${dmg} sát thương vào ${selectedOpponent.name}!`, 'trap')
              triggerBanner(`🪤 Phản đòn ${dmg} sát thương!`)
            } else if (trap.effectType === 'TRAP_DESTROY_ATTACKER' && !immune) {
              currentAiGY.push(attacker.card)
              currentAiMons[slotIdx] = null
              addLog('PLAYER', `🪤 BẪY KÍCH HOẠT: [${trap.vietnameseName}] phá hủy [${attacker.card.vietnameseName}]!`, 'trap')
              triggerBanner(`🪤 ${trap.vietnameseName} tiêu diệt ${attacker.card.vietnameseName}!`)
            } else if (trap.effectType === 'TRAP_NEGATE_AND_HEAL_1000') {
              setPlayerLP(prev => prev + attacker.currentAtk)
              addLog('PLAYER', `🪤 BẪY KÍCH HOẠT: [${trap.vietnameseName}] chặn đòn và hồi +${attacker.currentAtk} LP!`, 'trap')
            }
            setAiMonsters([...currentAiMons])
            setPlayerBackrow([...currentPlayerBack])
            setAiGY([...currentAiGY])
            setPlayerGY([...currentPlayerGY])
            await wait(950)
            continue
          }

          const dmg = attacker.currentAtk
          setPlayerLP(prev => Math.max(0, prev - dmg))
          addLog('AI', `⚔️ [${attacker.card.vietnameseName}] tấn công trực diện bạn (-${dmg} LP)!`, 'attack')
          triggerBanner(`💥 ${attacker.card.vietnameseName} tấn công trực diện: -${dmg} LP!`)
          await wait(900)
        } else {
          const beatableTargets = pActiveSlots.filter(({ mon }) =>
            mon.position === 'ATK' ? attacker.currentAtk >= mon.currentAtk : attacker.currentAtk > mon.currentDef
          )
          if (beatableTargets.length > 0) {
            const targetObj = beatableTargets[0]
            const target = targetObj.mon

            const pTrapIdx = currentPlayerBack.findIndex(b => b !== null && isAttackResponseTrap(b.card))

            if (pTrapIdx !== -1 && currentPlayerBack[pTrapIdx]) {
              const trap = currentPlayerBack[pTrapIdx]!.card
              currentPlayerBack[pTrapIdx] = null
              currentPlayerGY.push(trap)
              const immune = attacker.card.effectType === 'CANNOT_BE_DESTROYED_BY_TRAP'

              if (trap.effectType === 'TRAP_DESTROY_ALL_ATTACKERS' && !immune) {
                currentAiMons.forEach((m, idx) => {
                  if (m && m.position === 'ATK') {
                    currentAiGY.push(m.card)
                    currentAiMons[idx] = null
                  }
                })
                addLog('PLAYER', `🪤 BẪY KÍCH HOẠT: [${trap.vietnameseName}] quét sạch quái thú tấn công!`, 'trap')
              } else if (trap.effectType === 'TRAP_REFLECT_ATTACK_DAMAGE') {
                setAiLP(prev => Math.max(0, prev - attacker.currentAtk))
                addLog('PLAYER', `🪤 BẪY KÍCH HOẠT: [${trap.vietnameseName}] phản ngược ${attacker.currentAtk} sát thương!`, 'trap')
              } else if (trap.effectType === 'TRAP_DESTROY_ATTACKER' && !immune) {
                currentAiGY.push(attacker.card)
                currentAiMons[slotIdx] = null
                addLog('PLAYER', `🪤 BẪY KÍCH HOẠT: [${trap.vietnameseName}] tiêu diệt [${attacker.card.vietnameseName}]!`, 'trap')
              } else if (trap.effectType === 'TRAP_NEGATE_AND_HEAL_1000') {
                setPlayerLP(prev => prev + attacker.currentAtk)
                addLog('PLAYER', `🪤 BẪY KÍCH HOẠT: [${trap.vietnameseName}] hồi +${attacker.currentAtk} LP!`, 'trap')
              }
              setAiMonsters([...currentAiMons])
              setPlayerBackrow([...currentPlayerBack])
              setAiGY([...currentAiGY])
              setPlayerGY([...currentPlayerGY])
              await wait(950)
              continue
            }

            if (target.position === 'ATK') {
              if (attacker.currentAtk > target.currentAtk) {
                const diff = attacker.currentAtk - target.currentAtk
                currentPlayerGY.push(target.card)
                currentPlayerMons[targetObj.idx] = null
                setPlayerLP(prev => Math.max(0, prev - diff))
                addLog(
                  'AI',
                  `⚔️ [${attacker.card.vietnameseName}] tiêu diệt [${target.card.vietnameseName}] và gây ${diff} sát thương!`,
                  'attack'
                )
              } else {
                currentPlayerGY.push(target.card)
                currentAiGY.push(attacker.card)
                currentPlayerMons[targetObj.idx] = null
                currentAiMons[slotIdx] = null
                addLog('AI', `💥 [${attacker.card.vietnameseName}] và [${target.card.vietnameseName}] cùng bị hủy diệt!`, 'attack')
              }
            } else {
              currentPlayerGY.push(target.card)
              currentPlayerMons[targetObj.idx] = null
              if (attacker.card.effectType === 'PIERCING_DAMAGE') {
                const pierce = attacker.currentAtk - target.currentDef
                setPlayerLP(prev => Math.max(0, prev - pierce))
                addLog('AI', `突き [${attacker.card.vietnameseName}] phá thủ của [${target.card.vietnameseName}] và gây ${pierce} sát thương xuyên giáp!`, 'attack')
              } else {
                addLog('AI', `⚔️ [${attacker.card.vietnameseName}] tiêu diệt [${target.card.vietnameseName}] đang ở thế Thủ!`, 'attack')
              }
            }
            setPlayerMonsters([...currentPlayerMons])
            setAiMonsters([...currentAiMons])
            setPlayerGY([...currentPlayerGY])
            setAiGY([...currentAiGY])
            await wait(900)
          }
        }
      }

      // Kết thúc lượt AI -> Chuyển sang lượt Người chơi
      setPhase('END')
      await wait(650)

      const nextTurnNum = turnNumber + 1
      setTurnNumber(nextTurnNum)
      setTurnOwner('PLAYER')
      setPhase('MAIN1')
      setHasNormalSummoned(false)

      setPlayerMonsters(prev =>
        prev.map(m =>
          m ? { ...m, hasAttackedThisTurn: false, justSummonedThisTurn: false, positionChangedThisTurn: false } : null
        )
      )

      setPlayerDeck(prevDeck => {
        if (prevDeck.length === 0) return prevDeck
        const [drawn, ...rest] = prevDeck
        setPlayerHand(h => [...h, drawn])
        addLog('PLAYER', `🎴 Lượt ${nextTurnNum}: Bạn rút được [${drawn.vietnameseName}]!`, 'info')
        return rest
      })

      triggerBanner(`LƯỢT ${nextTurnNum} - ĐẾN LƯỢT BẠN!`)
      aiRunningRef.current = false
    }

    runAiSequence()
  }, [turnOwner, duelStarted, winner])

  // Kiểm tra các công thức Dung Hợp (Fusion) hiện có thể triệu hồi từ Bài Trên Tay + Quái Trên Sân
  const availableFusions: FusionRecipe[] = FUSION_RECIPES.filter(recipe => {
    const allPlayerPoolIds = [
      ...playerHand.map(c => c.id),
      ...playerMonsters.filter((m): m is FieldMonster => m !== null).map(m => m.card.id)
    ]
    const hasCatalyst = recipe.catalystIds.some(catId => allPlayerPoolIds.includes(catId))
    if (!hasCatalyst) return false

    const tempPool = [...allPlayerPoolIds]
    for (const matId of recipe.materials) {
      const idx = tempPool.indexOf(matId)
      if (idx === -1) return false
      tempPool.splice(idx, 1)
    }
    return Boolean(CARD_MAP[recipe.resultCardId])
  })

  // Thực hiện Triệu Hồi Dung Hợp Anime
  const handlePerformFusion = (recipe: FusionRecipe) => {
    if (turnOwner !== 'PLAYER' || phase !== 'MAIN1' || winner) return
    const fusionCard = CARD_MAP[recipe.resultCardId]
    if (!fusionCard) return

    const nextHand = [...playerHand]
    const nextMons = [...playerMonsters]
    const nextGY = [...playerGY]

    // Tiêu hao bài phép Dung hợp
    const catHandIdx = nextHand.findIndex(c => recipe.catalystIds.includes(c.id))
    if (catHandIdx !== -1) {
      nextGY.push(nextHand[catHandIdx])
      nextHand.splice(catHandIdx, 1)
    }

    // Tiêu hao các quái thú nguyên liệu (ưu tiên trên sân trước để giải phóng ô, sau đó trên tay)
    for (const matId of recipe.materials) {
      const fieldIdx = nextMons.findIndex(m => m && m.card.id === matId)
      if (fieldIdx !== -1 && nextMons[fieldIdx]) {
        nextGY.push(nextMons[fieldIdx]!.card)
        nextMons[fieldIdx] = null
      } else {
        const handIdx = nextHand.findIndex(c => c.id === matId)
        if (handIdx !== -1) {
          nextGY.push(nextHand[handIdx])
          nextHand.splice(handIdx, 1)
        }
      }
    }

    const emptySlot = nextMons.findIndex(m => m === null)
    const targetSlot = emptySlot !== -1 ? emptySlot : 0
    if (nextMons[targetSlot]) {
      nextGY.push(nextMons[targetSlot]!.card)
    }

    nextMons[targetSlot] = {
      instanceId: nextInstanceId('fusion'),
      card: fusionCard,
      position: 'ATK',
      faceDown: false,
      currentAtk: fusionCard.atk || 2500,
      currentDef: fusionCard.def || 2000,
      hasAttackedThisTurn: false,
      justSummonedThisTurn: true,
      positionChangedThisTurn: false
    }

    const nextAiMons = [...aiMonsters]
    const nextAiGY = [...aiGY]
    applyMonsterSummonEffect(fusionCard, true, nextMons, nextAiMons, nextGY, nextAiGY)

    setPlayerHand(nextHand)
    setPlayerMonsters(nextMons)
    setAiMonsters(nextAiMons)
    setPlayerGY(nextGY)
    setAiGY(nextAiGY)
    setSelectedHandIndex(null)
    sfx.playMagic()

    addLog('PLAYER', `🌀 DUNG HỢP THÀNH CÔNG! Triệu hồi [${fusionCard.vietnameseName}] (ATK ${fusionCard.atk})!`, 'summon')
    triggerBanner(`🌀 DUNG HỢP: ${fusionCard.vietnameseName}!`)
  }

  // Nếu chưa bắt đầu trận đấu -> Hiện màn hình Chọn Đối Thủ (BotSelect)
  if (!duelStarted) {
    return (
      <BotSelect
        selectedOpponent={selectedOpponent}
        clearedStages={clearedStages}
        onSelectOpponent={setSelectedOpponent}
        onStartDuel={startNewDuel}
      />
    )
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 relative">
      {/* Thông báo nổi giữa màn hình */}
      {bannerAlert && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-bounce">
          <div className="px-6 py-2.5 rounded-lg bg-yellow-300 text-slate-950 font-black text-sm pixel-box">
            {bannerAlert}
          </div>
        </div>
      )}

      {/* Bảng Thông Báo Thắng / Thua Pixel RPG */}
      {winner && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full pixel-box bg-amber-50 p-7 text-center space-y-5">
            <div className="mx-auto w-16 h-16 rounded-xl bg-yellow-300 border-2 border-slate-900 flex items-center justify-center">
              {winner === 'PLAYER' ? (
                <Trophy className="w-10 h-10 text-amber-800" />
              ) : (
                <Skull className="w-10 h-10 text-rose-600" />
              )}
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-950">
                {winner === 'PLAYER' ? '🏆 YOU WIN! CHIẾN THẮNG!' : '💀 YOU LOSE! THẤT BẠI!'}
              </h2>
              <p className="text-xs font-bold text-slate-700 mt-1">{winReason}</p>
            </div>
            <p className="text-xs italic font-semibold text-slate-900 bg-white p-3.5 rounded-lg border-2 border-slate-900">
              "{winner === 'PLAYER' ? selectedOpponent.quoteLose : selectedOpponent.quoteWin}"
            </p>
            {winner === 'PLAYER' && (
              <div className="space-y-2">
                <div className="py-2 px-4 rounded-lg bg-emerald-200 border-2 border-slate-900 text-slate-950 font-black text-sm inline-flex items-center gap-2">
                  <Gem className="w-4 h-4 text-emerald-800" />
                  <span>Phần thưởng: +{selectedOpponent.rewardGems} Gems!</span>
                </div>
                {selectedOpponent.rewardCardId && CARD_MAP[selectedOpponent.rewardCardId] && (
                  <div className="p-2.5 rounded-lg bg-yellow-200 border-2 border-slate-900 text-slate-950 font-black text-xs">
                    🎁 Nhận thêm 1 thẻ bài Boss: [{CARD_MAP[selectedOpponent.rewardCardId].vietnameseName}] vào Kho!
                  </div>
                )}
              </div>
            )}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => startNewDuel(selectedOpponent, currentStageNumber)}
                className="flex-1 py-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs pixel-btn flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tái Đấu Ngay</span>
              </button>
              <button
                onClick={() => setDuelStarted(false)}
                className="flex-1 py-3 rounded-lg bg-white hover:bg-slate-200 text-slate-950 font-black text-xs pixel-btn"
              >
                Về Bản Đồ Cốt Truyện
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cột Trái (9 phần): Bàn Đấu Chính */}
      <div className="xl:col-span-9">
        <DuelBoard
          playerLP={playerLP}
          aiLP={aiLP}
          turnNumber={turnNumber}
          turnOwner={turnOwner}
          phase={phase}
          fieldId={activeFieldId}
          selectedOpponent={selectedOpponent}
          hasNormalSummoned={hasNormalSummoned}
          playerDeckCount={playerDeck.length}
          playerHand={playerHand}
          playerMonsters={playerMonsters}
          playerBackrow={playerBackrow}
          playerGYCount={playerGY.length}
          aiDeckCount={aiDeck.length}
          aiHandCount={aiHand.length}
          aiMonsters={aiMonsters}
          aiBackrow={aiBackrow}
          aiGYCount={aiGY.length}
          availableFusions={availableFusions}
          onPerformFusion={handlePerformFusion}
          selectedHandIndex={selectedHandIndex}
          selectedAttackerSlot={selectedAttackerSlot}
          onSelectHandIndex={setSelectedHandIndex}
          onSelectAttackerSlot={setSelectedAttackerSlot}
          onSummonMonster={handleSummonMonsterFromHand}
          onActivateSpellFromHand={handleActivateSpellFromHand}
          onSetSpellTrapFromHand={handleSetSpellTrapFromHand}
          onActivateSetBackrow={handleActivateSetBackrow}
          onToggleMonsterPosition={handleToggleMonsterPosition}
          onAttackTarget={(atkSlot, targetSlot) => resolveAttack(true, atkSlot, targetSlot)}
          onEnterBattlePhase={enterBattlePhase}
          onEndTurn={endPlayerTurn}
          onExitDuel={() => setDuelStarted(false)}
          onInspectCard={onInspectCard}
          onBannerAlert={triggerBanner}
          onOpenPlayerGY={() => setViewingGY('PLAYER')}
          onOpenAiGY={() => setViewingGY('AI')}
        />
      </div>

      {/* Cột Phải (3 phần): Nhật Ký Trận Đấu */}
      <div className="xl:col-span-3">
        <DuelLog
          logs={logs}
          turnNumber={turnNumber}
          opponentName={selectedOpponent.name}
        />
      </div>

      {/* Hộp thoại xem Mộ Bài */}
      <GraveModal
        title={viewingGY === 'PLAYER' ? 'Mộ Bài Của Bạn' : `Mộ Bài Của ${selectedOpponent.name}`}
        cards={viewingGY === 'PLAYER' ? playerGY : viewingGY === 'AI' ? aiGY : null}
        onClose={() => setViewingGY(null)}
        onInspectCard={onInspectCard}
      />
    </div>
  )
}
