// Sound Engine permanently disabled per design requirements
class SoundEngine {
  init() {}
  setMuted(_muted: boolean) {}
  startAmbientDrone() {}
  stopAmbientDrone() {}
  playClick() {}
  playHover() {}
  playKeypress() {}
  playVerified() {}
  playInterceptAlert() {}
  playScramble() {}
  playWhoosh() {}
  playSuccess() {}
  playError() {}
  playAlarm() {}
}

export const sound = new SoundEngine();
