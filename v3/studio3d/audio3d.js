import { EMBEDDED_AUDIO_ASSETS } from '../../v2/vendor/audioAssets.js';

const NOTE_FREQ_3D = {
  A2: 110.0,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

const CALM_BASS_3D = ['A2', 'A2', 'E3', 'A2', 'F3', 'F3', 'C3', 'F3', 'G3', 'G3', 'D3', 'G3', 'E3', 'E3', 'G3', 'E3'];
const CALM_ARP_3D = ['A3', 'C4', 'E4', 'A4', 'F3', 'A3', 'C4', 'F4', 'G3', 'B3', 'D4', 'G4', 'E3', 'G3', 'B3', 'E4'];

const INTENSE_BASS_3D = ['A2', 'A3', 'A2', 'A3', 'F3', 'F3', 'C3', 'F3', 'G3', 'G3', 'D3', 'G3', 'E3', 'E3', 'G3', 'E3'];
const INTENSE_LEAD_3D = [
  'A4', null, 'C5', 'E5', 'A5', null, 'E5', 'C5',
  'D5', 'C5', 'A4', null, 'G4', 'A4', 'C5', null,
  'A4', null, 'C5', 'E5', 'G5', null, 'E5', 'D5',
  'E5', null, 'C5', 'A4', 'G4', null, 'E4', null,
];

const CRISIS_BASS_3D = ['A2', 'A3', 'A2', 'A3', 'Bb4', 'A3', 'G3', 'E3', 'F3', 'F3', 'C3', 'F3', 'E3', 'E3', 'G3', 'E3'];
const CRISIS_LEAD_3D = [
  'A5', 'E5', 'F5', 'E5', 'A5', null, 'Bb4', 'A4',
  'G5', 'E5', 'D5', 'C5', 'A4', 'C5', 'E5', 'A5',
  'A5', 'E5', 'G5', 'E5', 'F5', 'D5', 'E5', 'C5',
  'E5', 'D5', 'C5', 'B3', 'E5', null, 'A5', null,
];

export const WEATHER_SFX_MAP = {
  rain: {
    assetKey: 'sfxImpact',
    synthMode: 'thunderRain',
    labelZh: '區域性暴雨（雷雨落水聲）',
  },
  static: {
    assetKey: 'sfxStatic',
    synthMode: 'empCrackle',
    labelZh: '靜電風暴（等離子充能＋高壓電弧）',
  },
  sandstorm: {
    assetKey: 'sfxSandstorm',
    synthMode: 'howlingWind',
    labelZh: '沙塵暴（風沙呼嘯掃頻）',
  },
  refog: {
    assetKey: 'sfxRefog',
    synthMode: 'fogHorn',
    labelZh: '濃霧再起（超低音霧角＋霧氣湧動）',
  },
};

export function countAliveMobileUnits(engine) {
  let blue = 0;
  let red = 0;
  for (const u of engine?.units || []) {
    if (u.alive && !u.isHq) {
      if (u.team === 'blue') blue++;
      else if (u.team === 'red') red++;
    }
  }
  return { blue, red };
}

export function computeBgmTier(engine, highlight = null) {
  if (!engine) return 'calm';
  const { blue, red } = countAliveMobileUnits(engine);
  if (!engine.finished && (blue < 3 || red < 3)) {
    return 'crisis';
  }
  const bHq = engine.units?.find((u) => u.team === 'blue' && u.isHq);
  const rHq = engine.units?.find((u) => u.team === 'red' && u.isHq);
  const lowHq = (bHq && bHq.hp / bHq.maxHp < 0.4) || (rHq && rHq.hp / rHq.maxHp < 0.4);
  if (highlight?.active || engine.inCombat?.blue || engine.inCombat?.red || lowHq) {
    return 'combat';
  }
  return 'calm';
}

function decodeBase64ToArrayBuffer(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes.buffer;
}

export class StudioAudio3D {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.bgmBusGain = null;
    this.bgmNormalGain = null;
    this.bgmCrisisGain = null;
    this.chiptuneGain = null;
    this.customGain = null;
    this.sfxGain = null;
    this.weatherAmbientGain = null;
    this.weatherFilter = null;
    this.weatherNoiseSource = null;
    this.streamDest = null;

    this.enabled = true;
    this.volume = 0.45;
    this.bgmPlaying = false;
    this.tier = 'calm'; // 'calm' | 'combat' | 'crisis'
    this.musicStyle = 'assetlib'; // 'assetlib' | 'chiptune' | 'custom'
    this.stepIdx = 0;
    this.synthTimerId = null;

    this.buffers = {};
    this.decodingPromise = null;
    this.assetsDecoded = false;
    this.normalSource = null;
    this.crisisSource = null;

    this.customAudioEl = null;
    this.customSource = null;

    this.activeWeatherKind = 'none';
    this.lastSfxMs = {
      shot: 0,
      exp: 0,
      bridge: 0,
      orbital: 0,
      crisis: 0,
      rain: 0,
      static: 0,
      sandstorm: 0,
      refog: 0,
    };
  }

  ensureContext() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.volume;

    this.bgmBusGain = this.ctx.createGain();
    this.bgmBusGain.gain.value = 0.68;

    this.bgmNormalGain = this.ctx.createGain();
    this.bgmNormalGain.gain.value = 0;
    this.bgmCrisisGain = this.ctx.createGain();
    this.bgmCrisisGain.gain.value = 0;
    this.chiptuneGain = this.ctx.createGain();
    this.chiptuneGain.gain.value = 0;
    this.customGain = this.ctx.createGain();
    this.customGain.gain.value = 0;

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.85;

    this.weatherAmbientGain = this.ctx.createGain();
    this.weatherAmbientGain.gain.value = 0;
    this.weatherFilter = this.ctx.createBiquadFilter();
    this.weatherFilter.type = 'bandpass';
    this.weatherFilter.frequency.value = 1200;
    this.weatherFilter.Q.value = 1.0;

    this.streamDest = this.ctx.createMediaStreamDestination();

    this.bgmNormalGain.connect(this.bgmBusGain);
    this.bgmCrisisGain.connect(this.bgmBusGain);
    this.chiptuneGain.connect(this.bgmBusGain);
    this.customGain.connect(this.bgmBusGain);
    this.bgmBusGain.connect(this.masterGain);

    this.sfxGain.connect(this.masterGain);
    this.weatherFilter.connect(this.weatherAmbientGain);
    this.weatherAmbientGain.connect(this.masterGain);

    this.masterGain.connect(this.ctx.destination);
    this.masterGain.connect(this.streamDest);

    this._initWeatherAmbientLoop();
    this._decodeEmbeddedAssets();
  }

  _initWeatherAmbientLoop() {
    if (!this.ctx || this.weatherNoiseSource) return;
    const len = this.ctx.sampleRate * 2;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.connect(this.weatherFilter);
    src.start();
    this.weatherNoiseSource = src;
  }

  _decodeEmbeddedAssets() {
    if (this.decodingPromise || !this.ctx || typeof EMBEDDED_AUDIO_ASSETS === 'undefined') {
      return this.decodingPromise;
    }
    const keys = Object.keys(EMBEDDED_AUDIO_ASSETS);
    this.decodingPromise = Promise.all(
      keys.map(async (k) => {
        const asset = EMBEDDED_AUDIO_ASSETS[k];
        if (!asset?.base64) return;
        try {
          const ab = decodeBase64ToArrayBuffer(asset.base64);
          this.buffers[k] = await this.ctx.decodeAudioData(ab);
        } catch {
          // Graceful fallback to procedural Web Audio synthesis
        }
      })
    ).then(() => {
      this.assetsDecoded = Boolean(this.buffers.bgmNormal && this.buffers.bgmCrisis);
      if (this.bgmPlaying && this.musicStyle === 'assetlib' && this.assetsDecoded) {
        this._startAssetLoops();
      }
      this._applyMixerState();
    });
    return this.decodingPromise;
  }

  _startAssetLoops() {
    if (!this.ctx || !this.buffers.bgmNormal || !this.buffers.bgmCrisis) return;
    if (this.normalSource || this.crisisSource) return;

    const now = this.ctx.currentTime + 0.02;
    const nSrc = this.ctx.createBufferSource();
    nSrc.buffer = this.buffers.bgmNormal;
    nSrc.loop = true;
    nSrc.connect(this.bgmNormalGain);
    nSrc.start(now);

    const cSrc = this.ctx.createBufferSource();
    cSrc.buffer = this.buffers.bgmCrisis;
    cSrc.loop = true;
    cSrc.connect(this.bgmCrisisGain);
    cSrc.start(now);

    this.normalSource = nSrc;
    this.crisisSource = cSrc;
    this.stopSynthTimer();
    this._applyMixerState();
  }

  _stopAssetLoops() {
    for (const key of ['normalSource', 'crisisSource']) {
      if (this[key]) {
        try {
          this[key].stop();
          this[key].disconnect();
        } catch {
          // ignore stop errors
        }
        this[key] = null;
      }
    }
  }

  getAudioStream() {
    this.ensureContext();
    return this.streamDest ? this.streamDest.stream : null;
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, Number(val) || 0));
    this.ensureContext();
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.03);
    }
  }

  setEnabled(on) {
    this.enabled = Boolean(on);
    if (!this.enabled) {
      this.stopBgm();
      this._fadeWeatherAmbient(0, 1200, 1.0);
    }
  }

  setMusicStyle(style) {
    this.musicStyle = style === 'chiptune' || style === 'custom' ? style : 'assetlib';
    if (this.bgmPlaying) {
      this.startBgm();
    } else {
      this._applyMixerState();
    }
  }

  setTier(tier) {
    const nextTier = tier === 'crisis' || tier === 'combat' ? tier : 'calm';
    const prevTier = this.tier;
    this.tier = nextTier;
    if (prevTier !== 'crisis' && nextTier === 'crisis' && this.bgmPlaying && this.enabled) {
      this.playCrisisStinger();
    }
    this._applyMixerState();
  }

  _applyMixerState() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const tc = 0.35;

    if (!this.enabled || !this.bgmPlaying) {
      this.bgmNormalGain.gain.setTargetAtTime(0, now, 0.08);
      this.bgmCrisisGain.gain.setTargetAtTime(0, now, 0.08);
      this.chiptuneGain.gain.setTargetAtTime(0, now, 0.08);
      this.customGain.gain.setTargetAtTime(0, now, 0.08);
      return;
    }

    if (this.musicStyle === 'custom' && this.customAudioEl) {
      this.bgmNormalGain.gain.setTargetAtTime(0, now, 0.15);
      this.bgmCrisisGain.gain.setTargetAtTime(0, now, 0.15);
      this.chiptuneGain.gain.setTargetAtTime(0, now, 0.15);
      this.customGain.gain.setTargetAtTime(this.tier === 'crisis' ? 1.0 : 0.82, now, tc);
      return;
    }

    if (this.musicStyle === 'assetlib' && this.assetsDecoded && this.normalSource && this.crisisSource) {
      this.chiptuneGain.gain.setTargetAtTime(0, now, 0.15);
      this.customGain.gain.setTargetAtTime(0, now, 0.15);
      if (this.tier === 'crisis') {
        this.bgmNormalGain.gain.setTargetAtTime(0, now, tc);
        this.bgmCrisisGain.gain.setTargetAtTime(1.0, now, tc);
        this.crisisSource.playbackRate.setTargetAtTime(1.04, now, 0.25);
      } else if (this.tier === 'combat') {
        this.bgmNormalGain.gain.setTargetAtTime(0.95, now, tc);
        this.bgmCrisisGain.gain.setTargetAtTime(0, now, tc);
        this.normalSource.playbackRate.setTargetAtTime(1.03, now, 0.25);
      } else {
        this.bgmNormalGain.gain.setTargetAtTime(0.65, now, tc);
        this.bgmCrisisGain.gain.setTargetAtTime(0, now, tc);
        this.normalSource.playbackRate.setTargetAtTime(0.96, now, 0.25);
      }
      return;
    }

    // Chiptune mode (or transient pre-decode fallback)
    this.bgmNormalGain.gain.setTargetAtTime(0, now, 0.15);
    this.bgmCrisisGain.gain.setTargetAtTime(0, now, 0.15);
    this.customGain.gain.setTargetAtTime(0, now, 0.15);
    this.chiptuneGain.gain.setTargetAtTime(0.85, now, 0.15);
  }

  loadCustomAudioFile(file) {
    this.ensureContext();
    if (!this.ctx || !file) return;
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      URL.revokeObjectURL(this.customAudioEl.src);
    }
    const el = new Audio(URL.createObjectURL(file));
    el.loop = true;
    const src = this.ctx.createMediaElementSource(el);
    src.connect(this.customGain);
    this.customAudioEl = el;
    this.customSource = src;
    this.musicStyle = 'custom';
    if (this.bgmPlaying) {
      this._stopAssetLoops();
      this.stopSynthTimer();
      el.play().catch(() => {});
      this._applyMixerState();
    }
  }

  startBgm() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    this.bgmPlaying = true;

    if (this.musicStyle === 'custom' && this.customAudioEl) {
      this._stopAssetLoops();
      this.stopSynthTimer();
      this.customAudioEl.play().catch(() => {});
      this._applyMixerState();
      return;
    }

    if (this.customAudioEl) this.customAudioEl.pause();

    if (this.musicStyle === 'assetlib' && this.assetsDecoded) {
      this.stopSynthTimer();
      this._startAssetLoops();
      this._applyMixerState();
      return;
    }

    this._stopAssetLoops();
    if (!this.synthTimerId) {
      this._scheduleNextSynthTick();
    }
    this._applyMixerState();
  }

  stopSynthTimer() {
    if (this.synthTimerId) {
      clearTimeout(this.synthTimerId);
      this.synthTimerId = null;
    }
  }

  stopBgm() {
    this.bgmPlaying = false;
    this.stopSynthTimer();
    this._stopAssetLoops();
    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }
    this._fadeWeatherAmbient(0, 1200, 1.0);
    this._applyMixerState();
  }

  _scheduleNextSynthTick() {
    if (!this.bgmPlaying || !this.enabled) {
      this.synthTimerId = null;
      return;
    }
    if (this.musicStyle === 'assetlib' && this.assetsDecoded) {
      this.synthTimerId = null;
      this._startAssetLoops();
      return;
    }
    const stepMs = this.tier === 'crisis' ? 102 : this.tier === 'combat' ? 132 : 150;
    this._tickBgm();
    this.synthTimerId = setTimeout(() => this._scheduleNextSynthTick(), stepMs);
  }

  _playTone(freq, type, durSec, gainVal, targetGain) {
    if (!this.ctx || !freq) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(gainVal, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + durSec);
    osc.connect(g);
    g.connect(targetGain || this.chiptuneGain);
    osc.start(now);
    osc.stop(now + durSec + 0.02);
  }

  _playNoiseDrum(durSec, gainVal, hihat = false, targetGain = null, filterFreq = null) {
    if (!this.ctx) return;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * durSec));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * (hihat ? 0.25 : 0.45)));
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = hihat ? 'highpass' : 'bandpass';
    filter.frequency.value = filterFreq || (hihat ? 4200 : 850);
    const g = this.ctx.createGain();
    g.gain.value = gainVal;
    src.connect(filter);
    filter.connect(g);
    g.connect(targetGain || this.chiptuneGain);
    src.start();
  }

  _playAssetBuffer(key, gainVal = 0.7, opts = {}) {
    if (!this.ctx || !this.buffers[key]) return false;
    const src = this.ctx.createBufferSource();
    src.buffer = this.buffers[key];
    if (opts.playbackRate) src.playbackRate.value = opts.playbackRate;

    let node = src;
    if (opts.lowpassHz) {
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = opts.lowpassHz;
      node.connect(lp);
      node = lp;
    }

    const g = this.ctx.createGain();
    const now = this.ctx.currentTime;
    g.gain.setValueAtTime(gainVal, now);
    if (opts.fadeOutStartSec && opts.fadeOutEndSec) {
      g.gain.setValueAtTime(gainVal, now + opts.fadeOutStartSec);
      g.gain.exponentialRampToValueAtTime(0.001, now + opts.fadeOutEndSec);
    }
    node.connect(g);
    g.connect(this.sfxGain);
    src.start(now, opts.offsetSec || 0, opts.durationSec);
    return true;
  }

  _tickBgm() {
    if (!this.enabled || !this.bgmPlaying || !this.ctx || this.ctx.state !== 'running') return;
    const i = this.stepIdx;
    this.stepIdx = (this.stepIdx + 1) % 32;

    if (this.tier === 'crisis') {
      const bassNote = CRISIS_BASS_3D[i % CRISIS_BASS_3D.length];
      this._playTone(NOTE_FREQ_3D[bassNote], 'sawtooth', 0.09, 0.24, this.chiptuneGain);
      const leadNote = CRISIS_LEAD_3D[i % CRISIS_LEAD_3D.length];
      if (leadNote) {
        this._playTone(NOTE_FREQ_3D[leadNote], 'square', 0.085, 0.16, this.chiptuneGain);
      }
      if (i % 2 === 0) this._playTone(68, 'sine', 0.09, 0.44, this.chiptuneGain);
      if (i % 4 === 2) this._playNoiseDrum(0.08, 0.26, false, this.chiptuneGain);
      else this._playNoiseDrum(0.035, 0.13, true, this.chiptuneGain);
    } else if (this.tier === 'combat') {
      const bassNote = INTENSE_BASS_3D[i % INTENSE_BASS_3D.length];
      this._playTone(NOTE_FREQ_3D[bassNote], 'triangle', 0.12, 0.34, this.chiptuneGain);
      const leadNote = INTENSE_LEAD_3D[i % INTENSE_LEAD_3D.length];
      if (leadNote) {
        this._playTone(NOTE_FREQ_3D[leadNote], 'square', 0.11, 0.16, this.chiptuneGain);
      }
      if (i % 4 === 0) this._playTone(72, 'sine', 0.11, 0.4, this.chiptuneGain);
      else if (i % 4 === 2) this._playNoiseDrum(0.09, 0.22, false, this.chiptuneGain);
      else this._playNoiseDrum(0.04, 0.1, true, this.chiptuneGain);
    } else {
      const bassNote = CALM_BASS_3D[i % CALM_BASS_3D.length];
      this._playTone(NOTE_FREQ_3D[bassNote], 'triangle', 0.14, 0.24, this.chiptuneGain);
      if (i % 2 === 0) {
        const arpNote = CALM_ARP_3D[(i / 2) % CALM_ARP_3D.length];
        this._playTone(NOTE_FREQ_3D[arpNote], 'square', 0.11, 0.08, this.chiptuneGain);
      }
      if (i % 4 === 0) this._playNoiseDrum(0.03, 0.06, true, this.chiptuneGain);
    }
  }

  playCrisisStinger() {
    if (!this.enabled || !this.ctx) return;
    const nowMs = performance.now();
    if (nowMs - this.lastSfxMs.crisis < 8000) return;
    this.lastSfxMs.crisis = nowMs;

    this._playAssetBuffer('sfxBraam', 0.65, { durationSec: 2.2, fadeOutStartSec: 1.4, fadeOutEndSec: 2.2 });
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(110, now);
    osc2.frequency.setValueAtTime(164.81, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    osc1.connect(g);
    osc2.connect(g);
    g.connect(this.sfxGain);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.95);
    osc2.stop(now + 0.95);
  }

  playWeatherEvent(weatherType) {
    if (!this.enabled || !this.ctx) return;
    const meta = WEATHER_SFX_MAP[weatherType];
    if (!meta) return;

    const nowMs = performance.now();
    if (nowMs - (this.lastSfxMs[weatherType] || 0) < 1500) return;
    this.lastSfxMs[weatherType] = nowMs;

    const now = this.ctx.currentTime;
    if (weatherType === 'rain') {
      this._playAssetBuffer(meta.assetKey, 0.48, {
        lowpassHz: 420,
        durationSec: 2.4,
        fadeOutStartSec: 1.2,
        fadeOutEndSec: 2.4,
      });
      this._playNoiseDrum(1.4, 0.34, false, this.sfxGain, 260);
      this._playNoiseDrum(1.8, 0.24, false, this.sfxGain, 2400);
    } else if (weatherType === 'refog') {
      this._playAssetBuffer(meta.assetKey, 0.52, {
        durationSec: 2.6,
        fadeOutStartSec: 1.6,
        fadeOutEndSec: 2.6,
      });
      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      o1.type = 'triangle';
      o2.type = 'sine';
      o1.frequency.setValueAtTime(110, now);
      o2.frequency.setValueAtTime(165, now);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(520, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.24, now + 0.35);
      g.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
      o1.connect(lp);
      o2.connect(lp);
      lp.connect(g);
      g.connect(this.sfxGain);
      o1.start(now);
      o2.start(now);
      o1.stop(now + 2.1);
      o2.stop(now + 2.1);
      this._playNoiseDrum(1.5, 0.16, false, this.sfxGain, 480);
    } else if (weatherType === 'static') {
      this._playAssetBuffer(meta.assetKey, 0.55, {
        durationSec: 2.3,
        fadeOutStartSec: 1.4,
        fadeOutEndSec: 2.3,
      });
      for (let k = 0; k < 4; k++) {
        setTimeout(() => {
          if (this.enabled && this.ctx) {
            this._playNoiseDrum(0.07, 0.24, true, this.sfxGain, 3200 + k * 550);
          }
        }, k * 95);
      }
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1800, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.45);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.48);
    } else if (weatherType === 'sandstorm') {
      this._playAssetBuffer(meta.assetKey, 0.52, {
        durationSec: 2.4,
        fadeOutStartSec: 1.5,
        fadeOutEndSec: 2.4,
      });
      const len = Math.floor(this.ctx.sampleRate * 1.9);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI);
        d[i] = (Math.random() * 2 - 1) * env;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 3.2;
      bp.frequency.setValueAtTime(320, now);
      bp.frequency.exponentialRampToValueAtTime(980, now + 0.85);
      bp.frequency.exponentialRampToValueAtTime(420, now + 1.85);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.32, now);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.sfxGain);
      src.start(now);
    }
  }

  _fadeWeatherAmbient(gainVal, filterFreq, qVal) {
    if (!this.ctx || !this.weatherAmbientGain || !this.weatherFilter) return;
    const now = this.ctx.currentTime;
    this.weatherFilter.frequency.setTargetAtTime(filterFreq, now, 0.25);
    this.weatherFilter.Q.setTargetAtTime(qVal, now, 0.25);
    this.weatherAmbientGain.gain.setTargetAtTime(gainVal, now, 0.35);
  }

  updateActiveWeather(activeWeatherList = []) {
    if (!this.ctx || !this.enabled || !this.bgmPlaying || !Array.isArray(activeWeatherList) || activeWeatherList.length === 0) {
      if (this.activeWeatherKind !== 'none') {
        this.activeWeatherKind = 'none';
        this._fadeWeatherAmbient(0, 1200, 1.0);
      }
      return;
    }

    const types = new Set(activeWeatherList.map((w) => w.type));
    const nextKind = types.has('rain') ? 'rain' : types.has('sandstorm') ? 'sandstorm' : types.has('static') ? 'static' : 'none';
    if (nextKind === this.activeWeatherKind) return;
    this.activeWeatherKind = nextKind;

    if (nextKind === 'rain') this._fadeWeatherAmbient(0.11, 1600, 0.8);
    else if (nextKind === 'sandstorm') this._fadeWeatherAmbient(0.09, 520, 2.4);
    else if (nextKind === 'static') this._fadeWeatherAmbient(0.03, 2800, 5.5);
    else this._fadeWeatherAmbient(0, 1200, 1.0);
  }

  playShot() {
    if (!this.enabled || !this.ctx) return;
    const nowMs = performance.now();
    if (nowMs - this.lastSfxMs.shot < 140) return;
    this.lastSfxMs.shot = nowMs;
    this._playTone(540, 'square', 0.05, 0.1, this.sfxGain);
  }

  playExplosion() {
    if (!this.enabled || !this.ctx) return;
    const nowMs = performance.now();
    if (nowMs - this.lastSfxMs.exp < 180) return;
    this.lastSfxMs.exp = nowMs;
    this._playTone(95, 'sawtooth', 0.24, 0.24, this.sfxGain);
    this._playNoiseDrum(0.24, 0.28, false, this.sfxGain);
    this._playAssetBuffer('sfxImpact', 0.22, { durationSec: 1.0, fadeOutStartSec: 0.4, fadeOutEndSec: 1.0 });
  }

  playBridgeBroken() {
    if (!this.enabled || !this.ctx) return;
    const nowMs = performance.now();
    if (nowMs - this.lastSfxMs.bridge < 600) return;
    this.lastSfxMs.bridge = nowMs;
    this._playAssetBuffer('sfxImpact', 0.65, { durationSec: 1.9, fadeOutStartSec: 0.9, fadeOutEndSec: 1.9 });
    this._playNoiseDrum(0.45, 0.36, false, this.sfxGain, 340);
  }

  playOrbital() {
    if (!this.enabled || !this.ctx) return;
    const nowMs = performance.now();
    if (nowMs - this.lastSfxMs.orbital < 400) return;
    this.lastSfxMs.orbital = nowMs;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.35);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.37);
  }
}
