import React, { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import { AI_OPPONENTS, CARD_MAP, STARTER_DECK_IDS } from '../data/cards'
import {
  YugiohCard,
  FieldMonster,
  FieldSpellTrap,
  DuelPhase,
  OpponentAIProfile,
  DuelLogEntry
} from '../types/game'
import { CardView } from './CardView'
import {
  Swords,
  Shield,
  Zap,
  Flame,
  Play,
  RotateCcw,
  Skull,
  Trophy,
  Sparkles,
  ScrollText,
  ArrowRight,
  Gem,
  Eye
} from 'lucide-react'

interface DuelArenaProps {
  playerDeckIds: string[]
  onWinDuel: (rewardGems: number, opponentName: string) => void
  onInspectCard: (card: YugiohCard) => void
}

const shuffleCards = (cards: YugiohCard[]): YugiohCard[] => {
  const arr = [...cards]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

let uidCounter = 1
const nextInstanceId = (prefix: string) => `${prefix}-${Date.now()}-${uidCounter++}`

export const DuelArena: React.FC<DuelArenaProps> = ({
  playerDeckIds,
  onWinDuel,
  onInspectCard
}) => {
  const [selectedOpponent, setSelectedOpponent] = useState<OpponentAIProfile>(AI_OPPONENTS[0])
  const [duelStarted, setDuelStarted] = useState(false)

  // Life points & turn state
  const [playerLP, setPlayerLP] = useState(4000)
  const [aiLP, setAiLP] = useState(4000)
  const [turnNumber, setTurnNumber] = useState(1)
  const [turnOwner, setTurnOwner] = useState<'PLAYER' | 'AI'>('PLAYER')
  const [phase, setPhase] = useState<DuelPhase>('MAIN1')
  const [hasNormalSummoned, setHasNormalSummoned] = useState(false)
  const [winner, setWinner] = useState<'PLAYER' | 'AI' | null>(null)
  const [winReason, setWinReason] = useState('')

  // Player zones
  const [playerDeck, setPlayerDeck] = useState<YugiohCard[]>([])
  const [playerHand, setPlayerHand] = useState<YugiohCard[]>([])
  const [playerMonsters, setPlayerMonsters] = useState<(FieldMonster | null)[]>([null, null, null])
  const [playerBackrow, setPlayerBackrow] = useState<(FieldSpellTrap | null)[]>([null, null, null])
  const [playerGY, setPlayerGY] = useState<YugiohCard[]>([])

  // AI zones
  const [aiDeck, setAiDeck] = useState<YugiohCard[]>([])
  const [aiHand, setAiHand] = useState<YugiohCard[]>([])
  const [aiMonsters, setAiMonsters] = useState<(FieldMonster | null)[]>([null, null, null])
  const [aiBackrow, setAiBackrow] = useState<(FieldSpellTrap | null)[]>([null, null, null])
  const [aiGY, setAiGY] = useState<YugiohCard[]>([])

  // Selection states for Player Interaction
  const [selectedHandIndex, setSelectedHandIndex] = useState<number | null>(null)
  const [selectedAttackerSlot, setSelectedAttackerSlot] = useState<number | null>(null)
  const [bannerAlert, setBannerAlert] = useState<string | null>(null)
  const [logs, setLogs] = useState<DuelLogEntry[]>([])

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

  // Start a new duel against the chosen opponent
  const startNewDuel = (opp: OpponentAIProfile = selectedOpponent) => {
    const validIds = playerDeckIds.length >= 15 ? playerDeckIds : STARTER_DECK_IDS
    const pCards = shuffleCards(validIds.map(id => CARD_MAP[id]).filter(Boolean))
    const aCards = shuffleCards(opp.deckCardIds.map(id => CARD_MAP[id]).filter(Boolean))

    const pInitHand = pCards.slice(0, 4)
    const pRemainDeck = pCards.slice(4)

    const aInitHand = aCards.slice(0, 4)
    const aRemainDeck = aCards.slice(4)

    setPlayerLP(4000)
    setAiLP(4000)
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

  // Check LP Victory Conditions
  useEffect(() => {
    if (!duelStarted || winner) return
    if (aiLP <= 0) {
      setAiLP(0)
      setWinner('PLAYER')
      setWinReason(`Điểm gốc (LP) của ${selectedOpponent.name} đã về 0!`)
      addLog('SYSTEM', `🏆 CHIẾN THẮNG! Bạn đã đánh bại ${selectedOpponent.name} và nhận +${selectedOpponent.rewardGems} Gems!`, 'win')
      onWinDuel(selectedOpponent.rewardGems, selectedOpponent.name)
      confetti({ particleCount: 110, spread: 80, origin: { y: 0.6 } })
    } else if (playerLP <= 0) {
      setPlayerLP(0)
      setWinner('AI')
      setWinReason('Điểm gốc (LP) của bạn đã về 0!')
      addLog('SYSTEM', `💀 THẤT BẠI! ${selectedOpponent.name} đã chiến thắng trận đấu.`, 'damage')
    }
  }, [playerLP, aiLP, duelStarted, winner])

  // Helper to apply On-Summon Monster Effects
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
      if (isPlayer) {
        setAiLP(prev => Math.max(0, prev - 500))
      } else {
        setPlayerLP(prev => Math.max(0, prev - 500))
      }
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

  // ==================== PLAYER SUMMON / SET / ACTIVATE FROM HAND ====================
  const handleSummonMonsterFromHand = (handIdx: number, position: 'ATK' | 'DEF') => {
    if (turnOwner !== 'PLAYER' || phase !== 'MAIN1' || winner) return
    const card = playerHand[handIdx]
    if (!card || card.category !== 'MONSTER') return

    if (hasNormalSummoned) {
      triggerBanner('⚠️ Bạn đã Triệu hồi thường trong lượt này rồi!')
      return
    }

    const level = card.level || 4
    const requiredTributes = level >= 7 ? 2 : level >= 5 ? 1 : 0
    const currentMons = [...playerMonsters]
    const activeMonIndices = currentMons
      .map((m, idx) => (m ? idx : -1))
      .filter(idx => idx !== -1)

    if (activeMonIndices.length < requiredTributes) {
      triggerBanner(`⚠️ Cần ${requiredTributes} quái thú trên sân để Hiến tế cho [${card.vietnameseName}] (Lv.${level})!`)
      return
    }

    const nextGY = [...playerGY]
    // Auto-tribute weakest monsters if required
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

    const newFieldMonster: FieldMonster = {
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

    currentMons[emptySlot] = newFieldMonster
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

    addLog(
      'PLAYER',
      `✨ Triệu hồi [${card.vietnameseName}] (${position === 'ATK' ? `Công ${card.atk}` : `Thủ ${card.def}`})!`,
      'summon'
    )
  }

  // Execute Spell or Active Trap effect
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

        // Remove from whichever GY it came from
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

  // Toggle Monster ATK / DEF position during Main Phase 1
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

  // ==================== BATTLE RESOLUTION (WITH TRAP COUNTER TRIGGERS) ====================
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

    // 1. Check Defender Trap Cards!
    const trapSlotIdx = defBack.findIndex(
      b =>
        b !== null &&
        b.card.category === 'TRAP' &&
        [
          'TRAP_DESTROY_ALL_ATTACKERS',
          'TRAP_REFLECT_ATTACK_DAMAGE',
          'TRAP_DESTROY_ATTACKER',
          'TRAP_NEGATE_AND_HEAL_1000'
        ].includes(b.card.effectType)
    )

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
        if (attackerIsPlayer) {
          setPlayerLP(prev => Math.max(0, prev - reflectDmg))
        } else {
          setAiLP(prev => Math.max(0, prev - reflectDmg))
        }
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

    // 2. Normal Combat Resolution
    const actor = attackerIsPlayer ? 'PLAYER' : 'AI'
    if (targetSlot === 'DIRECT') {
      const dmg = attacker.currentAtk
      if (attackerIsPlayer) {
        setAiLP(prev => Math.max(0, prev - dmg))
      } else {
        setPlayerLP(prev => Math.max(0, prev - dmg))
      }
      addLog(
        actor,
        `⚔️ [${attacker.card.vietnameseName}] tấn công trực diện gây ${dmg} sát thương!`,
        'attack'
      )
      triggerBanner(`💥 Tấn công trực diện: -${dmg} LP!`)
    } else {
      const target = defList[targetSlot]
      if (!target) return

      if (target.position === 'ATK') {
        if (attacker.currentAtk > target.currentAtk) {
          const diff = attacker.currentAtk - target.currentAtk
          defGY.push(target.card)
          defList[targetSlot] = null
          if (attackerIsPlayer) setAiLP(prev => Math.max(0, prev - diff))
          else setPlayerLP(prev => Math.max(0, prev - diff))
          addLog(
            actor,
            `⚔️ [${attacker.card.vietnameseName}] (${attacker.currentAtk}) đánh bại [${target.card.vietnameseName}] (${target.currentAtk}), gây ${diff} sát thương!`,
            'attack'
          )
        } else if (attacker.currentAtk === target.currentAtk) {
          atkGY.push(attacker.card)
          defGY.push(target.card)
          atkList[attackerSlot] = null
          defList[targetSlot] = null
          addLog(
            actor,
            `💥 [${attacker.card.vietnameseName}] và [${target.card.vietnameseName}] đồng quy vu tận (cùng ${attacker.currentAtk} ATK)!`,
            'attack'
          )
        } else {
          const recoil = target.currentAtk - attacker.currentAtk
          atkGY.push(attacker.card)
          atkList[attackerSlot] = null
          if (attackerIsPlayer) setPlayerLP(prev => Math.max(0, prev - recoil))
          else setAiLP(prev => Math.max(0, prev - recoil))
          addLog(
            actor,
            `🛡️ [${attacker.card.vietnameseName}] tự hủy khi đâm vào [${target.card.vietnameseName}] (${target.currentAtk} ATK), chịu ${recoil} sát thương phản lực!`,
            'damage'
          )
        }
      } else {
        // Target is in DEF position
        if (attacker.currentAtk > target.currentDef) {
          defGY.push(target.card)
          defList[targetSlot] = null
          const hasPiercing = attacker.card.effectType === 'PIERCING_DAMAGE'
          if (hasPiercing) {
            const pierceDmg = attacker.currentAtk - target.currentDef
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
              `⚔️ [${attacker.card.vietnameseName}] phá vỡ phòng thủ của [${target.card.vietnameseName}] (${target.currentDef} DEF)!`,
              'attack'
            )
          }
        } else if (attacker.currentAtk < target.currentDef) {
          const recoil = target.currentDef - attacker.currentAtk
          if (attackerIsPlayer) setPlayerLP(prev => Math.max(0, prev - recoil))
          else setAiLP(prev => Math.max(0, prev - recoil))
          addLog(
            actor,
            `🛡️ Bức tường [${target.card.vietnameseName}] (${target.currentDef} DEF) bật ngược [${attacker.card.vietnameseName}], gây ${recoil} sát thương!`,
            'damage'
          )
        } else {
          addLog(
            actor,
            `🛡️ [${attacker.card.vietnameseName}] không thể xuyên qua [${target.card.vietnameseName}] (${target.currentDef} DEF).`,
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

  // ==================== TURN & PHASE TRANSITIONS ====================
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

  // ==================== AI AUTOMATED TURN CONTROLLER ====================
  useEffect(() => {
    if (!duelStarted || winner || turnOwner !== 'AI' || aiRunningRef.current) return
    aiRunningRef.current = true

    const runAiSequence = async () => {
      const wait = (ms: number) => new Promise(res => setTimeout(res, ms))
      await wait(900)

      // 1. AI DRAW PHASE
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

      // Reset AI monsters turn flags
      let currentAiMons = aiMonsters.map(m =>
        m ? { ...m, hasAttackedThisTurn: false, justSummonedThisTurn: false, positionChangedThisTurn: false } : null
      )
      let currentPlayerMons = [...playerMonsters]
      let currentAiBack = [...aiBackrow]
      let currentPlayerBack = [...playerBackrow]
      let currentAiGY = [...aiGY]
      let currentPlayerGY = [...playerGY]

      // 2. AI SPELL & TRAP USAGE
      for (let i = currentAiHand.length - 1; i >= 0; i--) {
        const card = currentAiHand[i]
        if (!card) continue

        if (card.category === 'SPELL') {
          // Check if spell makes sense to cast right now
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

      // 3. AI SUMMON MONSTER (Pick highest ATK summonable monster)
      const activeAiIndices = currentAiMons.map((m, idx) => (m ? idx : -1)).filter(idx => idx !== -1)
      const summonCandidates = currentAiHand
        .map((c, idx) => ({ card: c, idx }))
        .filter(({ card }) => {
          if (card.category !== 'MONSTER') return false
          const lv = card.level || 4
          const req = lv >= 7 ? 2 : lv >= 5 ? 1 : 0
          if (activeAiIndices.length < req) return false
          if (req === 0 && activeAiIndices.length >= 3) return false
          return true
        })
        .sort((a, b) => (b.card.atk || 0) - (a.card.atk || 0))

      if (summonCandidates.length > 0) {
        const chosen = summonCandidates[0]
        const lv = chosen.card.level || 4
        const req = lv >= 7 ? 2 : lv >= 5 ? 1 : 0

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

      // Check equip spells in AI hand after summoning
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

      // 4. AI BATTLE PHASE
      setPhase('BATTLE')
      await wait(750)

      for (let slotIdx = 0; slotIdx < 3; slotIdx++) {
        const attacker = currentAiMons[slotIdx]
        if (!attacker || attacker.position !== 'ATK') continue

        // Check if player has any monsters
        const pActiveSlots = currentPlayerMons
          .map((m, idx) => (m ? { mon: m, idx } : null))
          .filter((x): x is { mon: FieldMonster; idx: number } => x !== null)

        if (pActiveSlots.length === 0) {
          // Direct Attack!
          // Check Player Trap Card
          const pTrapIdx = currentPlayerBack.findIndex(
            b =>
              b !== null &&
              b.card.category === 'TRAP' &&
              [
                'TRAP_DESTROY_ALL_ATTACKERS',
                'TRAP_REFLECT_ATTACK_DAMAGE',
                'TRAP_DESTROY_ATTACKER',
                'TRAP_NEGATE_AND_HEAL_1000'
              ].includes(b.card.effectType)
          )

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
          // Find a player monster that AI can beat
          const beatableTargets = pActiveSlots.filter(({ mon }) =>
            mon.position === 'ATK' ? attacker.currentAtk >= mon.currentAtk : attacker.currentAtk > mon.currentDef
          )
          if (beatableTargets.length > 0) {
            // Attack the highest priority target
            const targetObj = beatableTargets[0]
            const target = targetObj.mon

            // Check player trap first
            const pTrapIdx = currentPlayerBack.findIndex(
              b =>
                b !== null &&
                b.card.category === 'TRAP' &&
                [
                  'TRAP_DESTROY_ALL_ATTACKERS',
                  'TRAP_REFLECT_ATTACK_DAMAGE',
                  'TRAP_DESTROY_ATTACKER',
                  'TRAP_NEGATE_AND_HEAL_1000'
                ].includes(b.card.effectType)
            )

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

      // 5. END AI TURN -> HAND OVER TO PLAYER
      setPhase('END')
      await wait(650)

      const nextTurnNum = turnNumber + 1
      setTurnNumber(nextTurnNum)
      setTurnOwner('PLAYER')
      setPhase('MAIN1')
      setHasNormalSummoned(false)

      // Reset player monster turn flags
      setPlayerMonsters(prev =>
        prev.map(m =>
          m ? { ...m, hasAttackedThisTurn: false, justSummonedThisTurn: false, positionChangedThisTurn: false } : null
        )
      )

      // Player draws 1 card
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

  // ==================== PRE-DUEL LOBBY (OPPONENT SELECTION) ====================
  if (!duelStarted) {
    return (
      <div className="space-y-8">
        <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 p-6 md:p-8 shadow-2xl">
          <div className="max-w-3xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Swords className="w-3.5 h-3.5" /> Speed Duel Arena • Battle City Rules
            </span>
            <h2 className="font-cinzel text-3xl font-black text-white">
              Chọn Đối Thủ Huyền Thoại Để Khiêu Chiến
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Mỗi bài thủ bắt đầu với <span className="text-amber-300 font-bold">4000 LP</span>, 3 ô Quái thú và 3 ô Phép/Bẫy.
              Quái thú Cấp 5-6 cần hiến tế 1 quái thú, Cấp 7+ cần hiến tế 2 quái thú. Đánh bại đối thủ để nhận <span className="text-amber-300 font-bold">Gems</span> mở gói bài!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
            {AI_OPPONENTS.map(opp => {
              const isSelected = selectedOpponent.id === opp.id
              const sigCard = CARD_MAP[opp.signatureCardId]
              return (
                <div
                  key={opp.id}
                  onClick={() => setSelectedOpponent(opp)}
                  className={`rounded-2xl border-2 p-5 cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-amber-400 bg-slate-900 shadow-2xl shadow-amber-500/25 -translate-y-1'
                      : 'border-slate-800 bg-slate-950/75 hover:border-slate-600'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl">{opp.avatarEmoji}</span>
                      <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        Độ khó: {opp.difficulty}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-cinzel text-lg font-black text-white leading-snug">{opp.name}</h3>
                      <p className="text-xs font-semibold text-amber-400">{opp.title}</p>
                    </div>

                    <p className="text-xs italic text-slate-400 bg-black/40 p-2.5 rounded-xl border border-white/5">
                      "{opp.quoteStart}"
                    </p>

                    {sigCard && (
                      <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950 border border-slate-800">
                        <img
                          src={sigCard.imageUrl}
                          alt={sigCard.name}
                          className="w-10 h-14 rounded object-cover border border-amber-400/50"
                        />
                        <div className="text-xs">
                          <div className="text-[10px] text-slate-400">Át Chủ Bài:</div>
                          <div className="font-bold text-amber-200">{sigCard.vietnameseName}</div>
                          <div className="text-[10px] text-amber-400 font-semibold">
                            ATK {sigCard.atk} / DEF {sigCard.def}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <Gem className="w-3.5 h-3.5" /> +{opp.rewardGems} Gems
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedOpponent(opp)
                        startNewDuel(opp)
                      }}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-xs flex items-center gap-1.5 hover:brightness-110 shadow-lg shadow-amber-500/20"
                    >
                      <Play className="w-3.5 h-3.5 fill-slate-950" />
                      <span>DUEL NGAY!</span>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // ==================== ACTIVE DUEL FIELD UI ====================
  const selectedHandCard = selectedHandIndex !== null ? playerHand[selectedHandIndex] : null
  const enemyHasMonsters = aiMonsters.some(m => m !== null)

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 relative">
      {/* Floating Banner Alert */}
      {bannerAlert && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-bounce">
          <div className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 font-cinzel font-black text-sm shadow-2xl border-2 border-white">
            {bannerAlert}
          </div>
        </div>
      )}

      {/* Victory / Defeat Modal Overlay */}
      {winner && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-3xl border-2 border-amber-400 bg-slate-900 p-7 text-center space-y-5 shadow-2xl">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-400 flex items-center justify-center">
              {winner === 'PLAYER' ? (
                <Trophy className="w-10 h-10 text-amber-400" />
              ) : (
                <Skull className="w-10 h-10 text-rose-500" />
              )}
            </div>
            <div>
              <h2 className="font-cinzel text-3xl font-black text-amber-300">
                {winner === 'PLAYER' ? 'YOU WIN! CHIẾN THẮNG!' : 'YOU LOSE! THẤT BẠI!'}
              </h2>
              <p className="text-xs text-slate-300 mt-1">{winReason}</p>
            </div>
            <p className="text-xs italic text-amber-100 bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              "{winner === 'PLAYER' ? selectedOpponent.quoteLose : selectedOpponent.quoteWin}"
            </p>
            {winner === 'PLAYER' && (
              <div className="py-2 px-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-sm inline-flex items-center gap-2">
                <Gem className="w-4 h-4" />
                <span>Phần thưởng chiến thắng: +{selectedOpponent.rewardGems} Gems!</span>
              </div>
            )}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => startNewDuel(selectedOpponent)}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 hover:brightness-110"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tái Đấu Ngay</span>
              </button>
              <button
                onClick={() => setDuelStarted(false)}
                className="flex-1 py-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
              >
                Đổi Đối Thủ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN DUEL BOARD (9 cols) */}
      <div className="xl:col-span-9 space-y-4">
        {/* Top Status Bar: Player vs AI LP & Phase Controls */}
        <div className="rounded-2xl border border-amber-500/30 bg-slate-900/95 p-4 flex flex-wrap items-center justify-between gap-4 shadow-xl">
          {/* Player LP */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center font-cinzel font-black text-slate-950 text-lg shadow">
              P1
            </div>
            <div>
              <div className="text-xs font-bold text-slate-300">BẠN (Bài Thủ)</div>
              <div className="text-xl font-black text-emerald-400 tracking-tight">
                LP: {playerLP}
              </div>
              <div className="w-32 h-2 rounded-full bg-slate-800 overflow-hidden mt-0.5">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-500"
                  style={{ width: `${Math.min(100, (playerLP / 4000) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Center Turn & Phase Controls */}
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-2">
              <span className="px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-cinzel font-bold text-xs">
                LƯỢT {turnNumber} • {turnOwner === 'PLAYER' ? 'LƯỢT CỦA BẠN' : `LƯỢT CỦA ${selectedOpponent.name}`}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-bold">
              <span className={`px-2.5 py-1 rounded-lg border ${phase === 'MAIN1' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
                1. MAIN PHASE
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              <span className={`px-2.5 py-1 rounded-lg border ${phase === 'BATTLE' ? 'bg-rose-600 text-white border-rose-400' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
                2. BATTLE PHASE
              </span>
            </div>
          </div>

          {/* Opponent LP */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs font-bold text-amber-300">{selectedOpponent.name}</div>
              <div className="text-xl font-black text-rose-400 tracking-tight">
                LP: {aiLP}
              </div>
              <div className="w-32 h-2 rounded-full bg-slate-800 overflow-hidden mt-0.5 ml-auto">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 to-orange-400 transition-all duration-500"
                  style={{ width: `${Math.min(100, (aiLP / 4000) * 100)}%` }}
                />
              </div>
            </div>
            <div className="w-11 h-11 rounded-xl bg-slate-800 border border-amber-500/40 flex items-center justify-center text-2xl">
              {selectedOpponent.avatarEmoji}
            </div>
          </div>
        </div>

        {/* BATTLEFIELD MAT */}
        <div className="rounded-3xl border-2 border-indigo-500/30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-950/50 via-slate-950 to-slate-950 p-5 space-y-5 shadow-2xl relative">
          {/* Opponent Info Strip */}
          <div className="flex items-center justify-between text-xs text-slate-400 px-2">
            <div className="flex items-center gap-3">
              <span>🎴 Bài trên tay đối thủ: <strong className="text-amber-300">{aiHand.length}</strong></span>
              <span>📚 Bộ bài: <strong className="text-slate-200">{aiDeck.length}</strong></span>
              <span>🪦 Mộ bài: <strong className="text-purple-300">{aiGY.length}</strong></span>
            </div>
            <button
              onClick={() => setDuelStarted(false)}
              className="text-xs text-slate-400 hover:text-amber-300 underline"
            >
              Thoát trận đấu
            </button>
          </div>

          {/* AI Spell & Trap Zone (3 slots) */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            {aiBackrow.map((slot, idx) => (
              <div
                key={`aiback-${idx}`}
                className="h-36 rounded-2xl border border-dashed border-rose-500/30 bg-rose-950/10 flex flex-col items-center justify-center p-2 relative"
              >
                <span className="absolute top-1.5 left-2 text-[9px] font-bold text-rose-400/50 uppercase">
                  Phép / Bẫy Địch #{idx + 1}
                </span>
                {slot ? (
                  <CardView
                    card={slot.card}
                    size="xs"
                    faceDown={slot.faceDown}
                    badgeText="ĐANG ÚP"
                  />
                ) : (
                  <span className="text-[10px] text-slate-600">Trống</span>
                )}
              </div>
            ))}
          </div>

          {/* AI Monster Zone (3 slots) */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            {aiMonsters.map((mon, idx) => {
              const isTargetable =
                turnOwner === 'PLAYER' && phase === 'BATTLE' && selectedAttackerSlot !== null && mon !== null
              return (
                <div
                  key={`aimon-${idx}`}
                  onClick={() => {
                    if (isTargetable && selectedAttackerSlot !== null) {
                      resolveAttack(true, selectedAttackerSlot, idx)
                    } else if (mon) {
                      onInspectCard(mon.card)
                    }
                  }}
                  className={`h-44 rounded-2xl border-2 flex flex-col items-center justify-center p-2 relative transition-all ${
                    isTargetable
                      ? 'border-rose-500 bg-rose-500/20 cursor-pointer ring-2 ring-rose-400 animate-pulse'
                      : 'border-amber-500/25 bg-amber-950/10'
                  }`}
                >
                  <span className="absolute top-1.5 left-2 text-[9px] font-bold text-amber-400/50 uppercase">
                    Quái Thú Địch #{idx + 1}
                  </span>
                  {mon ? (
                    <div className="flex flex-col items-center">
                      <CardView
                        card={mon.card}
                        size="xs"
                        defenseMode={mon.position === 'DEF'}
                        customAtk={mon.currentAtk}
                        customDef={mon.currentDef}
                        badgeText={isTargetable ? '🎯 NHẤN ĐỂ ĐÁNH!' : `${mon.position} ${mon.position === 'ATK' ? mon.currentAtk : mon.currentDef}`}
                      />
                    </div>
                  ) : (
                    <span className="text-[10px] text-slate-600">Trống</span>
                  )}
                </div>
              )
            })}
          </div>

          {/* Center Battlefield Divider + Direct Attack Button + Phase Action Buttons */}
          <div className="py-2 border-y border-amber-500/20 flex flex-wrap items-center justify-between gap-3 px-3">
            <div className="text-xs text-slate-300 flex items-center gap-2">
              {phase === 'MAIN1' && turnOwner === 'PLAYER' && (
                <span>
                  💡 <strong>Main Phase:</strong> Chọn bài dưới tay để Triệu hồi / Kích hoạt Phép / Úp Bẫy.
                </span>
              )}
              {phase === 'BATTLE' && turnOwner === 'PLAYER' && (
                <span className="text-rose-300 font-semibold">
                  ⚔️ <strong>Battle Phase:</strong> Chọn quái thú thế Công của bạn, sau đó chọn mục tiêu của đối thủ!
                </span>
              )}
              {turnOwner === 'AI' && (
                <span className="text-amber-300 animate-pulse">
                  ⏳ {selectedOpponent.name} đang suy tính nước đi...
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              {/* Direct Attack button when AI has no monsters */}
              {turnOwner === 'PLAYER' &&
                phase === 'BATTLE' &&
                selectedAttackerSlot !== null &&
                !enemyHasMonsters && (
                  <button
                    onClick={() => resolveAttack(true, selectedAttackerSlot, 'DIRECT')}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-white font-black text-xs flex items-center gap-1.5 shadow-lg shadow-rose-600/40 animate-bounce"
                  >
                    <Swords className="w-4 h-4" />
                    <span>TẤN CÔNG TRỰC DIỆN!</span>
                  </button>
                )}

              {turnOwner === 'PLAYER' && phase === 'MAIN1' && (
                <button
                  onClick={enterBattlePhase}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs flex items-center gap-1.5 shadow-lg shadow-rose-600/30 transition"
                >
                  <Swords className="w-4 h-4" />
                  <span>Vào Battle Phase</span>
                </button>
              )}

              {turnOwner === 'PLAYER' && (
                <button
                  onClick={endPlayerTurn}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 transition"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>Kết Thúc Lượt</span>
                </button>
              )}
            </div>
          </div>

          {/* PLAYER Monster Zone (3 slots) */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            {playerMonsters.map((mon, idx) => {
              const isSelectedAttacker = selectedAttackerSlot === idx
              const canAttack =
                turnOwner === 'PLAYER' &&
                phase === 'BATTLE' &&
                mon !== null &&
                mon.position === 'ATK' &&
                !mon.hasAttackedThisTurn

              return (
                <div
                  key={`pmon-${idx}`}
                  onClick={() => {
                    if (!mon) return
                    if (turnOwner === 'PLAYER' && phase === 'BATTLE') {
                      if (mon.position !== 'ATK') {
                        triggerBanner('⚠️ Quái thú đang ở thế Phòng Thủ (DEF) không thể tấn công!')
                        return
                      }
                      if (mon.hasAttackedThisTurn) {
                        triggerBanner('⚠️ Quái thú này đã tấn công trong lượt này rồi!')
                        return
                      }
                      setSelectedAttackerSlot(isSelectedAttacker ? null : idx)
                    } else {
                      onInspectCard(mon.card)
                    }
                  }}
                  className={`h-48 rounded-2xl border-2 flex flex-col items-center justify-center p-2 relative transition-all ${
                    isSelectedAttacker
                      ? 'border-amber-400 bg-amber-500/20 ring-2 ring-amber-300'
                      : canAttack
                      ? 'border-rose-400/80 bg-rose-950/20 hover:border-rose-300'
                      : 'border-amber-500/30 bg-amber-950/15'
                  }`}
                >
                  <span className="absolute top-1.5 left-2 text-[9px] font-bold text-amber-400/60 uppercase">
                    Quái Thú Bạn #{idx + 1}
                  </span>
                  {mon ? (
                    <div className="flex flex-col items-center gap-1.5">
                      <CardView
                        card={mon.card}
                        size="xs"
                        defenseMode={mon.position === 'DEF'}
                        customAtk={mon.currentAtk}
                        customDef={mon.currentDef}
                        badgeText={
                          isSelectedAttacker
                            ? '⚔️ CHỌN MỤC TIÊU!'
                            : canAttack
                            ? '⚔️ SẴN SÀNG ĐÁNH'
                            : `${mon.position} ${mon.position === 'ATK' ? mon.currentAtk : mon.currentDef}`
                        }
                      />
                      {turnOwner === 'PLAYER' && phase === 'MAIN1' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleToggleMonsterPosition(idx)
                          }}
                          className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30"
                        >
                          Đổi Công/Thủ
                        </button>
                      )}
                    </div>
                  ) : (
                    <span className="text-[10px] text-slate-600">Trống</span>
                  )}
                </div>
              )
            })}
          </div>

          {/* PLAYER Spell & Trap Zone (3 slots) */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            {playerBackrow.map((slot, idx) => (
              <div
                key={`pback-${idx}`}
                onClick={() => {
                  if (slot) handleActivateSetBackrow(idx)
                }}
                className="h-36 rounded-2xl border border-dashed border-emerald-500/30 bg-emerald-950/10 flex flex-col items-center justify-center p-2 relative cursor-pointer hover:border-emerald-400/60 transition"
              >
                <span className="absolute top-1.5 left-2 text-[9px] font-bold text-emerald-400/60 uppercase">
                  Phép / Bẫy Bạn #{idx + 1}
                </span>
                {slot ? (
                  <CardView
                    card={slot.card}
                    size="xs"
                    badgeText={slot.card.category === 'TRAP' ? '🪤 BẪY ÚP SẴN' : '⚡ NHẤN KÍCH HOẠT'}
                  />
                ) : (
                  <span className="text-[10px] text-slate-600">Trống</span>
                )}
              </div>
            ))}
          </div>

          {/* Player Deck & Graveyard Info Strip */}
          <div className="flex items-center justify-between text-xs text-slate-400 px-2 pt-1">
            <div className="flex items-center gap-4">
              <span>🎴 Bài trên tay: <strong className="text-amber-300">{playerHand.length}</strong></span>
              <span>📚 Bộ bài còn: <strong className="text-slate-200">{playerDeck.length}</strong></span>
              <span>🪦 Mộ bài: <strong className="text-purple-300">{playerGY.length}</strong></span>
            </div>
            <span className="text-[11px] text-amber-300">
              {hasNormalSummoned ? '✓ Đã Triệu hồi thường lượt này' : '★ Còn 1 lượt Triệu hồi thường'}
            </span>
          </div>
        </div>

        {/* PLAYER HAND & ACTION BAR */}
        <div className="rounded-3xl border border-amber-500/30 bg-slate-900/90 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-cinzel text-base font-black text-amber-300">
              Bài Trên Tay Của Bạn ({playerHand.length} lá)
            </h3>

            {/* Action Menu for Selected Card in Hand */}
            {selectedHandCard && turnOwner === 'PLAYER' && phase === 'MAIN1' && (
              <div className="flex flex-wrap items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl border border-amber-400/50">
                <span className="text-xs font-bold text-amber-200 mr-1">
                  [{selectedHandCard.vietnameseName}]:
                </span>

                {selectedHandCard.category === 'MONSTER' && (
                  <>
                    <button
                      onClick={() => handleSummonMonsterFromHand(selectedHandIndex!, 'ATK')}
                      className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1"
                    >
                      <Swords className="w-3.5 h-3.5" />
                      <span>Triệu Hồi Công (ATK {selectedHandCard.atk})</span>
                    </button>
                    <button
                      onClick={() => handleSummonMonsterFromHand(selectedHandIndex!, 'DEF')}
                      className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-1"
                    >
                      <Shield className="w-3.5 h-3.5" />
                      <span>Đặt Thủ (DEF {selectedHandCard.def})</span>
                    </button>
                  </>
                )}

                {selectedHandCard.category === 'SPELL' && (
                  <>
                    <button
                      onClick={() => handleActivateSpellFromHand(selectedHandIndex!)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Kích Hoạt Phép Ngay</span>
                    </button>
                    <button
                      onClick={() => handleSetSpellTrapFromHand(selectedHandIndex!)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                    >
                      Úp Xuống Sân
                    </button>
                  </>
                )}

                {selectedHandCard.category === 'TRAP' && (
                  <button
                    onClick={() => handleSetSpellTrapFromHand(selectedHandIndex!)}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-black text-xs flex items-center gap-1"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Úp Bẫy Phản Đòn</span>
                  </button>
                )}

                <button
                  onClick={() => onInspectCard(selectedHandCard)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-700 text-slate-300 hover:text-white text-xs flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Chi Tiết</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 min-h-[200px]">
            {playerHand.length === 0 ? (
              <p className="text-xs text-slate-500">Bạn đã đánh hết bài trên tay.</p>
            ) : (
              playerHand.map((card, idx) => (
                <div key={`${card.id}-hand-${idx}`} className="flex flex-col items-center gap-1.5">
                  <CardView
                    card={card}
                    size="sm"
                    selected={selectedHandIndex === idx}
                    onClick={() => {
                      setSelectedHandIndex(selectedHandIndex === idx ? null : idx)
                    }}
                  />
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* RIGHT SIDEBAR: DUEL LOG & QUICK RULES (3 cols) */}
      <div className="xl:col-span-3 space-y-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 space-y-3 sticky top-20">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="font-cinzel text-sm font-black text-amber-300 flex items-center gap-1.5">
              <ScrollText className="w-4 h-4 text-amber-400" />
              Nhật Ký Trận Đấu (Duel Log)
            </h3>
            <span className="text-[10px] text-slate-400">Lượt {turnNumber}</span>
          </div>

          <div className="h-[460px] overflow-y-auto space-y-2 pr-1 text-xs">
            {logs.map(entry => {
              const badgeColor =
                entry.actor === 'PLAYER'
                  ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
                  : entry.actor === 'AI'
                  ? 'border-rose-500/40 bg-rose-950/40 text-rose-200'
                  : 'border-amber-500/40 bg-amber-950/40 text-amber-200'

              return (
                <div
                  key={entry.id}
                  className={`p-2.5 rounded-xl border ${badgeColor} leading-relaxed text-[11px]`}
                >
                  <div className="flex items-center justify-between text-[9px] opacity-75 mb-0.5 font-bold">
                    <span>
                      {entry.actor === 'PLAYER' ? 'BẠN' : entry.actor === 'AI' ? selectedOpponent.name : 'HỆ THỐNG'}
                    </span>
                    <span>Turn {entry.turn}</span>
                  </div>
                  <div>{entry.text}</div>
                </div>
              )
            })}
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
            <div className="font-bold text-amber-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Mẹo Chiến Thuật:
            </div>
            <p>• Quái thú Lv.1-4 triệu hồi ngay. Lv.5-6 tự động hiến tế 1 quái thú yếu nhất trên sân, Lv.7+ hiến tế 2.</p>
            <p>• Bài Bẫy (Mirror Force, Magic Cylinder, Sakuretsu) khi úp xuống sân sẽ tự động kích hoạt khi đối thủ tấn công!</p>
          </div>
        </div>
      </div>
    </div>
  )
}
