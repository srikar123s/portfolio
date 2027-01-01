// Lightweight procedural Web Audio soundscape for /journey (zero downloads, muted by default).

let ctx: AudioContext | null = null
let masterGain: GainNode | null = null
let enabled = false

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!Ctor) return null
  if (!ctx) {
    ctx = new Ctor()
    const filter = ctx.createBiquadFilter()
    filter.type = "lowpass"
    filter.frequency.value = 320
    filter.Q.value = 0.6

    masterGain = ctx.createGain()
    masterGain.gain.value = 0.0001

    filter.connect(masterGain)
    masterGain.connect(ctx.destination)

    // Warm, ultra-subtle low harmonic chord pad (A2 + E3 + A3)
    const freqs = [110, 164.81, 220]
    freqs.forEach((freq, i) => {
      const osc = ctx!.createOscillator()
      osc.type = i === 0 ? "sine" : "triangle"
      osc.frequency.value = freq
      const g = ctx!.createGain()
      g.gain.value = i === 0 ? 0.45 : i === 1 ? 0.25 : 0.14
      osc.connect(g)
      g.connect(filter)
      osc.start()
    })
  }
  return ctx
}

export async function setAmbientAudio(next: boolean): Promise<boolean> {
  enabled = next
  if (!next) {
    if (ctx && masterGain) {
      const now = ctx.currentTime
      masterGain.gain.cancelScheduledValues(now)
      masterGain.gain.setTargetAtTime(0.0001, now, 0.22)
    }
    return false
  }
  const ac = ensureContext()
  if (!ac || !masterGain) return false
  if (ac.state === "suspended") await ac.resume()
  const now = ac.currentTime
  masterGain.gain.cancelScheduledValues(now)
  masterGain.gain.setTargetAtTime(0.045, now, 0.45)
  playChapterTick()
  return true
}

export function playChapterTick() {
  if (!enabled || !ctx || ctx.state !== "running") return
  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = "sine"
  osc.frequency.setValueAtTime(520, now)
  osc.frequency.exponentialRampToValueAtTime(190, now + 0.055)
  g.gain.setValueAtTime(0.04, now)
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.07)
  osc.connect(g)
  g.connect(ctx.destination)
  osc.start(now)
  osc.stop(now + 0.08)
}

export function disposeAmbientAudio() {
  enabled = false
  if (ctx) {
    void ctx.close()
    ctx = null
    masterGain = null
  }
}
