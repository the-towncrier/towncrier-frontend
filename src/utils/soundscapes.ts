export type SoundscapeId =
  | 'night-crowd'
  | 'festival'
  | 'solemn'
  | 'projector'
  | 'city'
  | 'outback'
  | 'medieval'
  | 'desert'
  | 'highlife'
  | 'coastal'
  | 'rainforest'
  | 'monastery'
  | 'harmattan'
  | 'marketplace'
  | 'ballroom'
  | 'calypso'
  | 'midnight-jazz'
  | 'drum-circle'
  | 'savanna-dusk'
  | 'epic-march'
  | 'library-archive'
  | 'steam-train'
  | 'harbor-fog'
  | 'celestial'
  | 'river-bend'
  | 'oasis-dawn'
  | 'ancient-temple'
  | 'acoustic-echo'
  | 'sunset-lounge'
  | 'caravan';

export interface SoundscapeInfo {
  id: SoundscapeId;
  label: string;
  mood: string;
  description: string;
}

export const ALL_SOUNDSCAPES: SoundscapeInfo[] = [
  { id: 'night-crowd', label: 'Night Crowd', mood: 'Intense / Historical', description: 'Warm nocturnal talking-drum pulse, distant gathering murmur, and deep cadence' },
  { id: 'highlife', label: 'Lagos Highlife', mood: 'Vibrant / Dancehall', description: 'Melodic palm-wine guitar plucks, walking upright bass, and agogo rhythm' },
  { id: 'festival', label: 'Grand Festival', mood: 'Celebratory / Upbeat', description: 'Joyful West African balafon melody, talking drum, and shekere groove' },
  { id: 'coastal', label: 'Atlantic Coastal', mood: 'Serene / Aquatic', description: 'Gentle rolling ocean tide, warm harmonic chords, and coastal kalimba' },
  { id: 'rainforest', label: 'Canopy Rainforest', mood: 'Tranquil / Nature', description: 'Lush wooden marimba droplets, tropical flute calls, and soft canopy air' },
  { id: 'savanna-dusk', label: 'Savanna Dusk', mood: 'Reflective / Golden Hour', description: 'Golden-hour kora arpeggios and warm sunset fifths' },
  { id: 'river-bend', label: 'River Bend', mood: 'Peaceful / Water', description: 'Flowing Niger river harp & wooden balafon ripples' },
  { id: 'oasis-dawn', label: 'Oasis Dawn', mood: 'Fresh / Morning', description: 'Crystalline morning harp arpeggios and gentle awakening chords' },
  { id: 'acoustic-echo', label: 'Acoustic Kora', mood: 'Intimate / Storytelling', description: 'Intimate West African 21-string kora & thumb-piano storytelling motif' },
  { id: 'drum-circle', label: 'Ceremonial Drums', mood: 'Ancestral / Grounded', description: 'Authentic djembe, dunun, and pitch-bent gangan talking-drum ensemble' },
  { id: 'marketplace', label: 'Vibrant Market', mood: 'Bustling / Energetic', description: 'Lively syncopated kalimba, talking drum calls, and warm wooden percussion' },
  { id: 'calypso', label: 'Island Calypso', mood: 'Sunny / Joyful', description: 'Warm harmonic steelpan melody, upright bass, and island groove' },
  { id: 'midnight-jazz', label: 'Midnight Jazz Club', mood: 'Smoky / Sophisticated', description: 'Velvet Rhodes electric piano seventh chords, walking bass, and soft brush swing' },
  { id: 'sunset-lounge', label: 'Sunset Lounge', mood: 'Mellow / Modern', description: 'Warm neo-soul electric piano progressions and mellow heartbeat pulse' },
  { id: 'ballroom', label: 'Archival Ballroom', mood: 'Nostalgic / Romantic', description: 'Graceful 3/4 vintage waltz melody on warm piano & upright acoustic bass' },
  { id: 'steam-train', label: 'Steam Express', mood: 'Journey / Kinetic', description: 'Rhythmic acoustic cross-country rail cadence and warm harmonica chords' },
  { id: 'library-archive', label: 'Scholar Archive', mood: 'Studious / Quiet', description: 'Contemplative chamber cello & delicate glass-harp archival study motif' },
  { id: 'ancient-temple', label: 'Ancient Temple', mood: 'Sacred / Deep', description: 'Resonant bronze ceremonial bells, deep court drone, and sacred intervals' },
  { id: 'monastery', label: 'Sacred Monastery', mood: 'Hallowed / Cathedral', description: 'Cathedral choir pad fifths and reverberant sanctuary chimes' },
  { id: 'solemn', label: 'Solemn Requiem', mood: 'Sombre / Reverent', description: 'Moving documentary string pad and slow reflective piano notes' },
  { id: 'desert', label: 'Sahara Sands', mood: 'Expansive / Arid', description: 'Sahelian ngoni lute melody echoing across vast desert horizons' },
  { id: 'harmattan', label: 'Harmattan Wind', mood: 'Dry / Atmospheric', description: 'Mystical pentatonic flute & warm desert chord swells' },
  { id: 'caravan', label: 'Desert Caravan', mood: 'Epic Journey / Plodding', description: 'Steady camel-stride bass drum, Tuareg guitar motif, and caravan bells' },
  { id: 'epic-march', label: 'Epic March', mood: 'Dramatic / Tense', description: 'Cinematic orchestral timpani cadence and noble brass-style fifths' },
  { id: 'city', label: 'Metropolis', mood: 'Urban / Fast', description: 'Kinetic Afro-urban electric piano pulse, bassline, and city night energy' },
  { id: 'medieval', label: 'Kingdom Era', mood: 'Historical / Court', description: 'Royal Benin & Mali court harp-lute melody with ceremonial percussion' },
  { id: 'projector', label: 'Newsreel Projector', mood: 'Vintage / Archival', description: 'Nostalgic documentary celesta & warm vintage cinema score' },
  { id: 'outback', label: 'Granite Ridge', mood: 'Ancient / Earthy', description: 'Deep earth resonance, wooden log drum, and ancient horizon chords' },
  { id: 'harbor-fog', label: 'Harbor Fog', mood: 'Mysterious / Marine', description: 'Nocturnal maritime horn fifths, gentle bell buoy, and lagoon echo' },
  { id: 'celestial', label: 'Celestial Echoes', mood: 'Cosmic / Infinite', description: 'Shimmering starlight harp cascade and warm ambient choir pad' },
];

export function getRandomSoundscape(seed?: string): SoundscapeInfo {
  if (seed) {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0;
    }
    const idx = Math.abs(hash) % ALL_SOUNDSCAPES.length;
    return ALL_SOUNDSCAPES[idx];
  }
  return ALL_SOUNDSCAPES[Math.floor(Math.random() * ALL_SOUNDSCAPES.length)];
}

export type CueId = 'whoosh' | 'pop' | 'bell' | 'tick' | 'dundun' | 'agogo' | 'shekere' | 'crowd';

function makeNoise(ctx: AudioContext, color: 'white' | 'brown'): AudioBuffer {
  const len = ctx.sampleRate * 3;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (color === 'white') {
      d[i] = w;
    } else {
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.0;
    }
  }
  return buf;
}

class Kit {
  private sources: AudioScheduledSourceNode[] = [];
  private timers: number[] = [];
  private alive = true;
  private echoIn: GainNode;

  constructor(
    public ctx: AudioContext,
    private out: AudioNode,
    private white: AudioBuffer,
    private brown: AudioBuffer
  ) {
    // Warm acoustic room echo network so melodic instruments sound lush and natural
    this.echoIn = ctx.createGain();
    this.echoIn.gain.value = 1.0;
    this.echoIn.connect(this.out);

    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.34;
    const fb = ctx.createGain();
    fb.gain.value = 0.28;
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 1350;
    const wet = ctx.createGain();
    wet.gain.value = 0.26;

    this.echoIn.connect(delay);
    delay.connect(damp);
    damp.connect(wet);
    wet.connect(this.out);
    damp.connect(fb);
    fb.connect(delay);
  }

  bed(color: 'white' | 'brown', type: BiquadFilterType, freq: number, gain: number, q = 0.8): GainNode {
    const src = this.ctx.createBufferSource();
    src.buffer = color === 'white' ? this.white : this.brown;
    src.loop = true;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.value = Math.min(gain, 0.035);
    src.connect(f).connect(g).connect(this.out);
    src.start();
    this.sources.push(src);
    return g;
  }

  /** Warm, detuned multi-voice harmonic pad with gentle filter breathing */
  pad(freqs: number[], gain = 0.028, lfoRate = 0.08): void {
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 720;
    this.lfo(filter.frequency, lfoRate, 180);

    const bus = this.ctx.createGain();
    bus.gain.value = gain;
    filter.connect(bus).connect(this.out);

    freqs.forEach((f, idx) => {
      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      o1.type = 'sine';
      o2.type = 'triangle';
      o1.frequency.value = f;
      o2.frequency.value = f * (idx % 2 === 0 ? 1.003 : 0.997);

      const g1 = this.ctx.createGain();
      const g2 = this.ctx.createGain();
      g1.gain.value = 0.7;
      g2.gain.value = 0.25;

      o1.connect(g1).connect(filter);
      o2.connect(g2).connect(filter);
      o1.start();
      o2.start();
      this.sources.push(o1, o2);
    });
  }

  drone(freq: number, gain: number, type: OscillatorType = 'sine'): GainNode {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 600;
    const g = this.ctx.createGain();
    g.gain.value = gain;
    o.connect(f).connect(g).connect(this.out);
    o.start();
    this.sources.push(o);
    return g;
  }

  lfo(param: AudioParam, rate: number, depth: number) {
    const o = this.ctx.createOscillator();
    o.frequency.value = rate;
    const g = this.ctx.createGain();
    g.gain.value = depth;
    o.connect(g).connect(param);
    o.start();
    this.sources.push(o);
  }

  /** Plucked acoustic string / kora / balafon / kalimba / warm piano note with overtone & echo */
  pluck(
    t: number,
    freq: number,
    dur = 0.9,
    gain = 0.055,
    timbre: 'kora' | 'balafon' | 'rhodes' | 'harp' | 'bell' = 'kora'
  ) {
    const o1 = this.ctx.createOscillator();
    const o2 = this.ctx.createOscillator();
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';

    if (timbre === 'kora' || timbre === 'harp') {
      o1.type = 'triangle';
      o2.type = 'sine';
      o2.frequency.value = freq * 2;
      f.frequency.setValueAtTime(2400, t);
      f.frequency.exponentialRampToValueAtTime(550, t + dur);
    } else if (timbre === 'balafon') {
      o1.type = 'sine';
      o2.type = 'sine';
      o2.frequency.value = freq * 2.98;
      f.frequency.setValueAtTime(1800, t);
      f.frequency.exponentialRampToValueAtTime(420, t + dur);
    } else if (timbre === 'bell') {
      o1.type = 'sine';
      o2.type = 'triangle';
      o2.frequency.value = freq * 2.41;
      f.frequency.setValueAtTime(3200, t);
      f.frequency.exponentialRampToValueAtTime(900, t + dur);
    } else {
      // rhodes / warm electric piano
      o1.type = 'sine';
      o2.type = 'triangle';
      o2.frequency.value = freq * 2;
      f.frequency.setValueAtTime(1400, t);
      f.frequency.exponentialRampToValueAtTime(480, t + dur);
    }

    o1.frequency.setValueAtTime(freq, t);

    const g1 = this.ctx.createGain();
    const g2 = this.ctx.createGain();
    g1.gain.value = 0.82;
    g2.gain.value = timbre === 'bell' ? 0.25 : 0.16;

    const env = this.ctx.createGain();
    const attack = timbre === 'rhodes' ? 0.025 : 0.01;
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(gain, t + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    o1.connect(g1).connect(f);
    o2.connect(g2).connect(f);
    f.connect(env).connect(this.echoIn);

    o1.start(t);
    o2.start(t);
    o1.stop(t + dur + 0.05);
    o2.stop(t + dur + 0.05);
  }

  /** Warm pitch-inflected West African talking drum (gangan) / djembe hit */
  drum(t: number, f0: number, f1: number, dur: number, gain: number) {
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    const g = this.ctx.createGain();
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(28, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.out);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  /** Talking drum squeeze with upward then downward pitch inflection */
  talkingDrum(t: number, fBase: number, fPeak: number, dur = 0.36, gain = 0.14) {
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    const sub = this.ctx.createOscillator();
    sub.type = 'triangle';

    o.frequency.setValueAtTime(fBase, t);
    o.frequency.exponentialRampToValueAtTime(fPeak, t + dur * 0.42);
    o.frequency.exponentialRampToValueAtTime(fBase * 0.85, t + dur);

    sub.frequency.setValueAtTime(fBase * 0.5, t);
    sub.frequency.exponentialRampToValueAtTime(fPeak * 0.5, t + dur * 0.42);

    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 480;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    const subG = this.ctx.createGain();
    subG.gain.value = 0.35;

    o.connect(f);
    sub.connect(subG).connect(f);
    f.connect(g).connect(this.echoIn);

    o.start(t);
    sub.start(t);
    o.stop(t + dur + 0.05);
    sub.stop(t + dur + 0.05);
  }

  hit(t: number, type: BiquadFilterType, freq: number, dur: number, gain: number, q = 1.4) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.white;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.out);
    src.start(t, Math.random() * 1.8, dur + 0.05);
  }

  tone(t: number, freq: number, type: OscillatorType, dur: number, gain: number, cutoff = 1600) {
    this.pluck(t, freq, dur, gain, type === 'triangle' ? 'kora' : 'rhodes');
    void cutoff;
  }

  loop(step: number, steps: number, fn: (i: number, t: number) => void) {
    let next = this.ctx.currentTime + 0.04;
    let i = 0;
    // Immediately schedule the first couple of steps so sound starts with 0 delay
    if (this.ctx.state === 'running') {
      for (let pre = 0; pre < 2; pre++) {
        fn(i % steps, next);
        next += step;
        i++;
      }
    }
    const id = window.setInterval(() => {
      if (!this.alive) return;
      if (this.ctx.state !== 'running') return;
      if (next < this.ctx.currentTime) {
        next = this.ctx.currentTime + 0.02;
      }
      let count = 0;
      while (next < this.ctx.currentTime + 0.18 && count < 6) {
        fn(i % steps, next);
        next += step;
        i++;
        count++;
      }
    }, 35);
    this.timers.push(id);
  }

  every(min: number, max: number, fn: (t: number) => void) {
    const tick = () => {
      if (!this.alive) return;
      if (this.ctx.state === 'running') {
        fn(this.ctx.currentTime + 0.02);
      }
      this.timers.push(window.setTimeout(tick, min + Math.random() * (max - min)));
    };
    this.timers.push(window.setTimeout(tick, 180 + Math.random() * 450));
  }

  dispose() {
    this.alive = false;
    this.timers.forEach((t) => {
      window.clearInterval(t);
      window.clearTimeout(t);
    });
    this.sources.forEach((s) => {
      try {
        s.stop();
      } catch {
        /* already stopped */
      }
    });
  }
}

const SCAPES: Record<SoundscapeId, (k: Kit) => void> = {
  'night-crowd': (k) => {
    // Warm nocturnal talking-drum & deep historical cadence
    k.pad([110.0, 164.81, 220.0], 0.024, 0.06);
    const notes = [220.0, 261.63, 293.66, 329.63, 261.63];
    k.loop(0.46, 8, (i, t) => {
      if (i === 0) k.talkingDrum(t, 110, 165, 0.38, 0.14);
      if (i === 4) k.drum(t, 92, 48, 0.34, 0.14);
      if (i === 2 || i === 6) k.pluck(t, notes[(i / 2) % notes.length], 0.75, 0.04, 'kora');
      if (i % 2 === 1) k.hit(t, 'bandpass', 2400, 0.04, 0.014, 1.8);
    });
  },
  highlife: (k) => {
    // 1960s Lagos Highlife: Palm-wine guitar arpeggios, upright walking bass & gentle agogo
    k.pad([130.81, 196.0, 246.94], 0.018, 0.08);
    const bass = [65.41, 82.41, 98.0, 110.0, 98.0, 82.41, 73.42, 98.0];
    const guitar = [261.63, 329.63, 392.0, 523.25, 440.0, 392.0, 329.63, 293.66];
    k.loop(0.34, 8, (i, t) => {
      if (i % 2 === 0) k.pluck(t, bass[i], 0.55, 0.065, 'rhodes');
      k.pluck(t + 0.02, guitar[i], 0.48, 0.048, 'kora');
      if (i === 0 || i === 3 || i === 6) {
        k.pluck(t, i === 0 ? 880 : 659.25, 0.18, 0.022, 'bell');
      }
      if (i % 2 === 1) k.hit(t, 'bandpass', 2800, 0.045, 0.016, 1.6);
    });
  },
  festival: (k) => {
    // Celebratory West African balafon, talking drum & shekere groove
    k.pad([146.83, 220.0], 0.02, 0.09);
    const balafon = [293.66, 369.99, 440.0, 587.33, 493.88, 440.0, 369.99, 329.63];
    k.loop(0.3, 8, (i, t) => {
      if (i === 0) k.talkingDrum(t, 125, 195, 0.32, 0.15);
      if (i === 4) k.drum(t, 105, 52, 0.28, 0.15);
      if ([0, 2, 3, 5, 6].includes(i)) {
        k.pluck(t, balafon[i], 0.42, 0.055, 'balafon');
      }
      if (i % 2 === 1) k.hit(t, 'bandpass', 3000, 0.05, 0.018, 1.8);
    });
  },
  coastal: (k) => {
    // Gentle ocean tide & serene coastal kalimba melody
    const surf = k.bed('white', 'lowpass', 360, 0.018, 0.5);
    k.lfo(surf.gain, 0.11, 0.008);
    k.pad([130.81, 196.0, 293.66], 0.025, 0.05);
    const kalimba = [392.0, 493.88, 523.25, 587.33, 659.25, 587.33, 523.25, 392.0];
    k.loop(0.48, 8, (i, t) => {
      if ([0, 2, 4, 5, 7].includes(i)) {
        k.pluck(t, kalimba[i], 0.85, 0.045, 'balafon');
      }
    });
  },
  rainforest: (k) => {
    // Canopy wooden marimba droplets & tranquil nature harmony
    k.bed('white', 'bandpass', 680, 0.012, 0.7);
    k.pad([146.83, 220.0, 261.63], 0.024, 0.06);
    const drops = [293.66, 349.23, 440.0, 523.25, 587.33, 440.0, 349.23, 293.66];
    k.loop(0.42, 8, (i, t) => {
      if ([0, 1, 3, 5, 6].includes(i)) {
        k.pluck(t, drops[i], 0.65, 0.048, 'balafon');
      }
    });
  },
  'savanna-dusk': (k) => {
    // Golden-hour kora arpeggios over warm twilight fifths
    k.pad([110.0, 164.81, 246.94], 0.026, 0.05);
    const kora = [220.0, 277.18, 329.63, 440.0, 369.99, 329.63, 277.18, 246.94];
    k.loop(0.44, 8, (i, t) => {
      k.pluck(t, kora[i], 0.8, 0.046, 'kora');
      if (i === 0) k.drum(t, 82, 44, 0.38, 0.11);
    });
  },
  'river-bend': (k) => {
    // Flowing river harp & wooden balafon ripples
    k.pad([130.81, 196.0, 261.63], 0.022, 0.07);
    const notes = [261.63, 293.66, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66];
    k.loop(0.38, 8, (i, t) => {
      k.pluck(t, notes[i], 0.7, 0.045, i % 2 === 0 ? 'harp' : 'balafon');
    });
  },
  'oasis-dawn': (k) => {
    // Morning harp arpeggios & peaceful awakening chords
    k.pad([146.83, 220.0, 277.18], 0.024, 0.05);
    const arp = [293.66, 369.99, 440.0, 554.37, 587.33, 554.37, 440.0, 369.99];
    k.loop(0.45, 8, (i, t) => {
      if (i !== 3 && i !== 7) {
        k.pluck(t, arp[i], 0.95, 0.044, 'harp');
      }
    });
  },
  'acoustic-echo': (k) => {
    // Intimate West African 21-string Kora storytelling motif
    k.pad([130.81, 196.0], 0.02, 0.05);
    const melody = [261.63, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63];
    const thumbBass = [130.81, 98.0, 110.0, 87.31];
    k.loop(0.36, 8, (i, t) => {
      if (i % 2 === 0) k.pluck(t, thumbBass[(i / 2) % thumbBass.length], 0.75, 0.055, 'kora');
      k.pluck(t + 0.03, melody[i], 0.65, 0.05, 'kora');
    });
  },
  'drum-circle': (k) => {
    // Ceremonial djembe, dunun & talking-drum ensemble
    k.pad([110.0, 164.81], 0.018, 0.06);
    k.loop(0.32, 8, (i, t) => {
      if (i === 0) k.drum(t, 98, 45, 0.34, 0.18);
      if (i === 3) k.talkingDrum(t, 120, 185, 0.3, 0.15);
      if (i === 4) k.drum(t, 110, 50, 0.3, 0.16);
      if (i === 6) k.talkingDrum(t, 150, 115, 0.26, 0.14);
      if (i === 2 || i === 5 || i === 7) k.pluck(t, i === 2 ? 220 : 293.66, 0.3, 0.038, 'balafon');
      if (i % 2 === 1) k.hit(t, 'bandpass', 2600, 0.04, 0.016, 1.8);
    });
  },
  marketplace: (k) => {
    // Lively syncopated kalimba, talking drum calls & market rhythm
    k.pad([130.81, 196.0], 0.018, 0.08);
    const notes = [261.63, 329.63, 392.0, 440.0, 392.0, 523.25, 440.0, 329.63];
    k.loop(0.33, 8, (i, t) => {
      if (i === 0 || i === 5) k.talkingDrum(t, 130, 190, 0.28, 0.13);
      if ([0, 1, 3, 4, 6].includes(i)) k.pluck(t, notes[i], 0.45, 0.048, 'balafon');
      if (i % 2 === 1) k.hit(t, 'bandpass', 2700, 0.04, 0.015, 1.6);
    });
  },
  calypso: (k) => {
    // Sunny steelpan melody & island upright bass
    k.pad([130.81, 196.0, 261.63], 0.018, 0.07);
    const pans = [523.25, 659.25, 587.33, 440.0, 523.25, 392.0, 440.0, 329.63];
    const bass = [130.81, 98.0, 110.0, 87.31];
    k.loop(0.34, 8, (i, t) => {
      if (i % 2 === 0) k.pluck(t, bass[(i / 2) % bass.length], 0.5, 0.055, 'rhodes');
      if ([0, 2, 3, 5, 6].includes(i)) k.pluck(t, pans[i], 0.42, 0.048, 'bell');
      if (i % 2 === 1) k.hit(t, 'bandpass', 2900, 0.04, 0.014, 1.7);
    });
  },
  'midnight-jazz': (k) => {
    // Velvet Rhodes electric piano 9th chords, walking upright bass & brush swing
    k.pad([110.0, 164.81, 196.0], 0.022, 0.05);
    const bass = [55.0, 65.41, 73.42, 82.41, 87.31, 82.41, 73.42, 65.41];
    const rhodes = [261.63, 329.63, 392.0, 493.88, 440.0, 392.0, 329.63, 293.66];
    k.loop(0.46, 8, (i, t) => {
      k.pluck(t, bass[i] * 2, 0.65, 0.06, 'rhodes');
      if ([0, 3, 5].includes(i)) {
        k.pluck(t + 0.03, rhodes[i], 1.1, 0.042, 'rhodes');
        k.pluck(t + 0.06, rhodes[(i + 2) % rhodes.length], 1.1, 0.034, 'rhodes');
      }
      if (i % 2 === 1) k.hit(t, 'bandpass', 2500, 0.06, 0.014, 1.4);
    });
  },
  'sunset-lounge': (k) => {
    // Mellow neo-soul Rhodes progression & gentle heartbeat pulse
    k.pad([130.81, 164.81, 196.0, 246.94], 0.025, 0.06);
    const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63];
    k.loop(0.48, 6, (i, t) => {
      if (i === 0) k.drum(t, 82, 42, 0.35, 0.14);
      k.pluck(t, notes[i], 0.9, 0.044, 'rhodes');
    });
  },
  ballroom: (k) => {
    // Graceful 3/4 vintage waltz on warm piano & acoustic bass
    k.pad([130.81, 196.0, 261.63], 0.022, 0.05);
    const waltz = [
      { b: 130.81, m: 392.0 },
      { b: 196.0, m: 329.63 },
      { b: 196.0, m: 261.63 },
      { b: 110.0, m: 440.0 },
      { b: 164.81, m: 329.63 },
      { b: 164.81, m: 293.66 },
    ];
    k.loop(0.48, 6, (i, t) => {
      const step = waltz[i];
      if (i % 3 === 0) k.pluck(t, step.b, 0.85, 0.06, 'rhodes');
      k.pluck(t + 0.02, step.m, 0.75, 0.045, 'harp');
    });
  },
  'steam-train': (k) => {
    // Rhythmic cross-country locomotive cadence & warm acoustic guitar chords
    k.pad([110.0, 164.81, 220.0], 0.02, 0.08);
    const guitar = [220.0, 277.18, 329.63, 440.0, 329.63, 277.18, 246.94, 329.63];
    k.loop(0.28, 8, (i, t) => {
      if (i === 0 || i === 4) k.drum(t, 88, 46, 0.22, 0.12);
      k.hit(t, 'bandpass', i % 2 === 0 ? 1500 : 1900, 0.05, i === 0 ? 0.024 : 0.014, 1.6);
      if (i % 2 === 0) k.pluck(t, guitar[i], 0.55, 0.042, 'kora');
    });
  },
  'library-archive': (k) => {
    // Contemplative scholar study: warm chamber pad & delicate glass-harp notes
    k.pad([110.0, 164.81, 220.0, 261.63], 0.026, 0.04);
    const study = [329.63, 392.0, 440.0, 523.25, 440.0, 392.0];
    k.loop(0.62, 6, (i, t) => {
      k.pluck(t, study[i], 1.15, 0.038, 'harp');
    });
  },
  'ancient-temple': (k) => {
    // Sacred bronze ceremonial bells & deep royal court harmony
    k.pad([98.0, 146.83, 196.0], 0.028, 0.04);
    const bells = [293.66, 392.0, 440.0, 587.33, 440.0, 392.0];
    k.loop(0.58, 6, (i, t) => {
      if (i === 0) k.drum(t, 86, 40, 0.5, 0.15);
      if ([0, 2, 4].includes(i)) k.pluck(t, bells[i], 1.3, 0.046, 'bell');
      if ([1, 3, 5].includes(i)) k.pluck(t, bells[i] * 0.5, 0.9, 0.038, 'kora');
    });
  },
  monastery: (k) => {
    // Cathedral choir fifths & reverberant sanctuary chimes
    k.pad([110.0, 164.81, 220.0, 329.63], 0.03, 0.04);
    const chime = [329.63, 440.0, 493.88, 659.25, 493.88, 440.0];
    k.loop(0.68, 6, (i, t) => {
      if (i % 2 === 0) k.pluck(t, chime[i], 1.5, 0.04, 'bell');
      else k.pluck(t, chime[i] * 0.5, 1.2, 0.035, 'harp');
    });
  },
  solemn: (k) => {
    // Moving documentary string pad & reflective piano intervals
    k.pad([110.0, 130.81, 164.81, 220.0], 0.028, 0.04);
    const piano = [220.0, 261.63, 329.63, 293.66, 261.63, 196.0];
    k.loop(0.64, 6, (i, t) => {
      k.pluck(t, piano[i], 1.35, 0.042, 'rhodes');
    });
  },
  desert: (k) => {
    // Sahelian ngoni lute melody across vast Sahara horizons
    const breeze = k.bed('white', 'lowpass', 320, 0.012, 0.6);
    k.lfo(breeze.gain, 0.06, 0.005);
    k.pad([110.0, 164.81, 220.0], 0.024, 0.05);
    const ngoni = [220.0, 261.63, 293.66, 392.0, 329.63, 293.66, 261.63, 220.0];
    k.loop(0.44, 8, (i, t) => {
      if (i !== 3 && i !== 7) k.pluck(t, ngoni[i], 0.78, 0.048, 'kora');
      if (i === 0) k.drum(t, 85, 44, 0.35, 0.12);
    });
  },
  harmattan: (k) => {
    // Mystical pentatonic desert harp & warm Sahelian chords
    k.pad([130.81, 196.0, 293.66], 0.025, 0.05);
    const pent = [261.63, 293.66, 349.23, 392.0, 440.0, 392.0, 349.23, 293.66];
    k.loop(0.46, 8, (i, t) => {
      k.pluck(t, pent[i], 0.85, 0.044, 'harp');
    });
  },
  caravan: (k) => {
    // Steady camel-stride cadence, Tuareg acoustic motif & desert bells
    k.pad([110.0, 164.81], 0.022, 0.06);
    const tuareg = [220.0, 261.63, 293.66, 329.63, 392.0, 329.63, 293.66, 261.63];
    k.loop(0.42, 8, (i, t) => {
      if (i === 0 || i === 4) k.drum(t, 95, 46, 0.32, 0.15);
      k.pluck(t, tuareg[i], 0.65, 0.046, 'kora');
      if (i === 2 || i === 6) k.pluck(t + 0.05, 587.33, 0.4, 0.024, 'bell');
    });
  },
  'epic-march': (k) => {
    // Cinematic orchestral timpani cadence & noble fifths
    k.pad([110.0, 164.81, 220.0], 0.028, 0.07);
    const motif = [220.0, 261.63, 329.63, 440.0, 392.0, 329.63, 293.66, 220.0];
    k.loop(0.42, 8, (i, t) => {
      if (i === 0 || i === 4) k.drum(t, 98, 42, 0.42, 0.18);
      if (i === 2 || i === 6) k.drum(t, 125, 58, 0.28, 0.13);
      if ([0, 2, 3, 5, 6].includes(i)) k.pluck(t, motif[i], 0.65, 0.045, 'rhodes');
    });
  },
  city: (k) => {
    // Kinetic Afro-urban electric piano pulse & warm bassline
    k.pad([130.81, 196.0, 246.94], 0.022, 0.08);
    const bass = [65.41, 65.41, 82.41, 98.0, 110.0, 98.0, 82.41, 73.42];
    const keys = [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63];
    k.loop(0.34, 8, (i, t) => {
      if (i === 0 || i === 4) k.drum(t, 92, 44, 0.28, 0.14);
      if (i % 2 === 0) k.pluck(t, bass[i] * 2, 0.45, 0.055, 'rhodes');
      k.pluck(t + 0.02, keys[i], 0.48, 0.042, 'rhodes');
      if (i % 2 === 1) k.hit(t, 'bandpass', 2800, 0.04, 0.014, 1.7);
    });
  },
  medieval: (k) => {
    // Royal Benin & Mali court harp-lute melody with ceremonial percussion
    k.pad([98.0, 146.83, 196.0], 0.024, 0.05);
    const lute = [196.0, 246.94, 293.66, 369.99, 392.0, 369.99, 293.66, 246.94];
    k.loop(0.44, 8, (i, t) => {
      if (i === 0) k.talkingDrum(t, 105, 155, 0.34, 0.13);
      k.pluck(t, lute[i], 0.78, 0.048, 'kora');
    });
  },
  projector: (k) => {
    // Nostalgic documentary celesta & warm archival cinema score
    k.pad([130.81, 164.81, 196.0, 261.63], 0.024, 0.05);
    const celesta = [261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 293.66];
    k.loop(0.45, 8, (i, t) => {
      k.pluck(t, celesta[i], 0.85, 0.042, 'bell');
      if (i % 2 === 0) k.hit(t, 'bandpass', 1800, 0.02, 0.01, 2.0);
    });
  },
  outback: (k) => {
    // Deep earth resonance, wooden log drum & ancient horizon chords
    k.pad([98.0, 146.83, 220.0], 0.026, 0.05);
    const logDrum = [196.0, 246.94, 293.66, 329.63, 392.0, 293.66];
    k.loop(0.5, 6, (i, t) => {
      if (i === 0) k.drum(t, 84, 42, 0.42, 0.15);
      k.pluck(t, logDrum[i], 0.75, 0.048, 'balafon');
    });
  },
  'harbor-fog': (k) => {
    // Nocturnal lagoon chords, gentle bell buoy & warm water ripples
    k.pad([98.0, 146.83, 196.0, 246.94], 0.028, 0.04);
    const buoy = [293.66, 369.99, 440.0, 392.0, 293.66, 246.94];
    k.loop(0.6, 6, (i, t) => {
      k.pluck(t, buoy[i], 1.2, 0.042, i % 2 === 0 ? 'bell' : 'rhodes');
    });
  },
  celestial: (k) => {
    // Shimmering starlight harp cascade & warm ambient choir pad
    k.pad([146.83, 220.0, 293.66, 369.99], 0.028, 0.05);
    const stars = [293.66, 369.99, 440.0, 554.37, 587.33, 659.25, 587.33, 440.0];
    k.loop(0.42, 8, (i, t) => {
      k.pluck(t, stars[i], 1.1, 0.042, i % 2 === 0 ? 'harp' : 'bell');
    });
  },
};

const CUES: Record<CueId, (k: Kit, t: number) => void> = {
  whoosh: (k, t) => {
    k.hit(t, 'bandpass', 900, 0.45, 0.16, 0.7);
    k.hit(t + 0.05, 'bandpass', 2400, 0.35, 0.08, 0.7);
  },
  pop: (k, t) => k.drum(t, 700, 180, 0.12, 0.25),
  bell: (k, t) => {
    k.pluck(t, 523.25, 1.8, 0.12, 'bell');
    k.pluck(t + 0.04, 1046.5, 1.2, 0.05, 'bell');
  },
  tick: (k, t) => k.hit(t, 'highpass', 3000, 0.03, 0.12),
  dundun: (k, t) => {
    k.talkingDrum(t, 135, 245, 0.32, 0.32);
    k.talkingDrum(t + 0.12, 210, 145, 0.26, 0.26);
  },
  agogo: (k, t) => {
    k.pluck(t, 880, 0.35, 0.24, 'bell');
    k.pluck(t + 0.09, 1318.5, 0.4, 0.26, 'bell');
  },
  shekere: (k, t) => {
    k.hit(t, 'bandpass', 2800, 0.09, 0.28, 1.8);
    k.drum(t + 0.02, 110, 60, 0.12, 0.22);
  },
  crowd: (k, t) => {
    k.hit(t, 'lowpass', 1200, 0.8, 0.28, 0.8);
    for (let j = 0; j < 6; j++) {
      k.pluck(t + j * 0.06, 261.63 + j * 55, 0.35, 0.06, 'balafon');
    }
  },
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private white: AudioBuffer | null = null;
  private brown: AudioBuffer | null = null;
  private stopCurrent: (() => void) | null = null;
  private currentId: SoundscapeId | null = null;
  private previewTimer: number | null = null;

  private clearPreviewTimer() {
    if (this.previewTimer !== null) {
      window.clearTimeout(this.previewTimer);
      this.previewTimer = null;
    }
  }

  private init(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const w = window as unknown as { webkitAudioContext?: typeof AudioContext };
      const AC = window.AudioContext ?? w.webkitAudioContext;
      if (!AC) return null;
      const ctx = new AC();
      const master = ctx.createGain();
      master.gain.value = 0.82;
      master.connect(ctx.destination);
      this.ctx = ctx;
      this.master = master;
      this.white = makeNoise(ctx, 'white');
      this.brown = makeNoise(ctx, 'brown');
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  start(id: SoundscapeId) {
    this.clearPreviewTimer();
    if (this.currentId === id && this.stopCurrent) {
      this.init();
      return;
    }
    this.stop();
    const ctx = this.init();
    if (!ctx || !this.master || !this.white || !this.brown) return;
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0, ctx.currentTime);
    bus.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.6);
    bus.connect(this.master);
    const kit = new Kit(ctx, bus, this.white, this.brown);
    SCAPES[id](kit);
    this.currentId = id;
    this.stopCurrent = () => {
      const t = ctx.currentTime;
      bus.gain.cancelScheduledValues(t);
      bus.gain.setValueAtTime(bus.gain.value, t);
      bus.gain.linearRampToValueAtTime(0, t + 0.45);
      window.setTimeout(() => {
        kit.dispose();
        bus.disconnect();
      }, 500);
    };
  }

  /**
   * Plays a soundscape for a brief audition window (default 5000ms) and then
   * smoothly fades out and stops so it never loops endlessly in the editor.
   */
  preview(id: SoundscapeId, durationMs = 5000) {
    this.clearPreviewTimer();
    this.stop();
    this.start(id);
    this.previewTimer = window.setTimeout(() => {
      this.previewTimer = null;
      this.stop();
    }, Math.max(1500, durationMs));
  }

  stop() {
    this.clearPreviewTimer();
    this.stopCurrent?.();
    this.stopCurrent = null;
    this.currentId = null;
  }

  pause() {
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend().catch(() => {});
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
  }

  cue(id: CueId) {
    const ctx = this.init();
    if (!ctx || !this.master || !this.white || !this.brown) return;
    const kit = new Kit(ctx, this.master, this.white, this.brown);
    CUES[id](kit, ctx.currentTime + 0.01);
  }
}

export const soundEngine = new SoundEngine();
