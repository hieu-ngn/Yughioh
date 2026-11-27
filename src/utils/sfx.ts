// ============================================================================
// HỆ THỐNG ÂM THANH TRÒ CHƠI - SOUND EFFECTS (src/utils/sfx.ts)
// Sử dụng Web Audio API thuần (không cần tải file MP3 ngoài, không bao giờ lỗi mạng)
// ============================================================================

class SoundManager {
  private ctx: AudioContext | null = null
  public muted: boolean = false

  constructor() {
    const savedMute = localStorage.getItem('ygo_nexus_muted_v1')
    this.muted = savedMute === 'true'
  }

  private getContext(): AudioContext | null {
    if (this.muted) return null
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  public toggleMute(): boolean {
    this.muted = !this.muted
    localStorage.setItem('ygo_nexus_muted_v1', String(this.muted))
    if (!this.muted) {
      this.playClick()
    }
    return this.muted
  }

  // Tiếng click chọn thẻ bài / chuyển nút
  public playClick() {
    const ctx = this.getContext()
    if (!ctx) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(680, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.06)
    gain.gain.setValueAtTime(0.08, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.06)
  }

  // Tiếng rút bài / lật thẻ bài
  public playDraw() {
    const ctx = this.getContext()
    if (!ctx) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(320, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(760, ctx.currentTime + 0.11)
    gain.gain.setValueAtTime(0.12, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.11)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.11)
  }

  // Tiếng triệu hồi quái thú lên sân
  public playSummon(isHighLevel: boolean = false) {
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime
    const notes = isHighLevel ? [261.6, 329.6, 392.0, 523.2, 659.2] : [329.6, 440, 587.3]
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = isHighLevel ? 'sawtooth' : 'triangle'
      osc.frequency.setValueAtTime(freq, now + idx * 0.055)
      gain.gain.setValueAtTime(0.11, now + idx * 0.055)
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.22)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + idx * 0.055)
      osc.stop(now + idx * 0.055 + 0.22)
    })
  }

  // Tiếng chém tấn công / trừ máu LP
  public playAttack() {
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(190, now)
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.25)
    gain.gain.setValueAtTime(0.22, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.25)
  }

  // Tiếng kích hoạt Phép / Bẫy hoặc mở trúng bài Ultra Rare
  public playMagic() {
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime
    const freqs = [523.25, 659.25, 783.99, 1046.5]
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(f, now + i * 0.06)
      gain.gain.setValueAtTime(0.12, now + i * 0.06)
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.3)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + i * 0.06)
      osc.stop(now + i * 0.06 + 0.3)
    })
  }

  // Tiếng nhạc chiến thắng trận đấu
  public playVictory() {
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime
    const melody = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5]
    const times = [0, 0.12, 0.24, 0.36, 0.52, 0.66]
    melody.forEach((f, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(f, now + times[i])
      gain.gain.setValueAtTime(0.15, now + times[i])
      gain.gain.exponentialRampToValueAtTime(0.001, now + times[i] + 0.28)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + times[i])
      osc.stop(now + times[i] + 0.28)
    })
  }
}

export const sfx = new SoundManager()
