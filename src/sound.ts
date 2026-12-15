// A soft arpeggio for each record. Create the audio graph on the first play gesture.
const chords = [
  [196, 247, 294, 370, 440],
  [175, 220, 262, 330, 392],
  [147, 175, 220, 262, 330],
  [165, 196, 247, 294, 370],
  [131, 165, 196, 247, 294],
]
export function createPlayer() {
  let context: AudioContext
  let gain: GainNode
  let timer: number | undefined
  let track = 0,
    step = 0
  function tick() {
    const envelope = context.createGain()
    const oscillator = context.createOscillator()
    const start = context.currentTime
    const note = [0, 2, 3, 1, 4, 3, 2, 1][step++ % 8]
    oscillator.frequency.value = chords[track][note]
    envelope.gain.setValueAtTime(0, start)
    envelope.gain.linearRampToValueAtTime(0.23, start + 0.08)
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + 2)
    oscillator.connect(envelope).connect(gain)
    oscillator.start()
    oscillator.stop(start + 2)
  }
  function volume(value: number) {
    if (gain) gain.gain.setTargetAtTime(value / 100, context.currentTime, 0.025)
  }
  return {
    volume,
    playing: () => timer !== undefined,
    change: (i: number) => {
      track = i
      step = 0
    },
    toggle: (value: number) => {
      if (timer !== undefined) {
        window.clearInterval(timer)
        timer = undefined
        volume(0)
        return false
      }
      if (!context) {
        context = new AudioContext()
        gain = context.createGain()
        gain.gain.value = 0
        gain.connect(context.destination)
      }
      void context.resume()
      volume(value)
      tick()
      timer = window.setInterval(tick, 380)
      return true
    },
  }
}
