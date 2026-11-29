// Original electronic chicken-cluck effect; no recorded audio.
function chickenCluck(t, tone) {
  for (const [offset, pitch] of [[0, 490], [0.13, 575], [0.27, 520]]) {
    tone(t + offset, pitch, 0.105, 'triangle', 0.18, pitch * 0.58);
    tone(t + offset, pitch * 2.04, 0.075, 'sine', 0.055, pitch * 1.2);
  }
}
