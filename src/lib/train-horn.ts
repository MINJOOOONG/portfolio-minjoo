/** "뿌뿌!" 기적 소리. 음원 파일 없이 브라우저에서 만든다. */
const NOTES = [311, 392, 466];
/** [시작, 길이] 초 */
const TOOTS: [number, number][] = [
  [0, 0.16],
  [0.24, 0.4],
];

let context: AudioContext | null = null;

export function scheduleHorn(ctx: BaseAudioContext) {
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1500;
  filter.connect(ctx.destination);

  for (const [start, length] of TOOTS) {
    const from = ctx.currentTime + start + 0.02;
    const volume = ctx.createGain();
    volume.gain.setValueAtTime(0, from);
    volume.gain.linearRampToValueAtTime(0.05, from + 0.03);
    volume.gain.setValueAtTime(0.05, from + length - 0.06);
    volume.gain.linearRampToValueAtTime(0, from + length);
    volume.connect(filter);
    for (const note of NOTES) {
      const tone = ctx.createOscillator();
      tone.type = "sawtooth";
      tone.frequency.setValueAtTime(note * 0.94, from);
      tone.frequency.linearRampToValueAtTime(note, from + 0.05);
      tone.connect(volume);
      tone.start(from);
      tone.stop(from + length);
    }
  }
}

/** 방문자가 페이지를 한 번도 누르지 않았으면 브라우저가 소리를 막으므로 조용히 넘어간다. */
export async function tootHorn() {
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  try {
    context ??= new AudioContext();
    if (context.state !== "running") {
      // 소리가 늦게 몰려 나오지 않도록 바로 켜질 때만 울린다
      const asked = performance.now();
      await context.resume();
      if (performance.now() - asked > 500) return;
    }
    scheduleHorn(context);
  } catch {
    // 소리를 낼 수 없는 브라우저에서는 기차만 움직인다
  }
}
