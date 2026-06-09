import { useCallback, useRef } from 'react';

let audioCtx: AudioContext | null = null;

function getContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioCtx;
}

export function useAudio() {
  const musicNodes = useRef<{ osc: OscillatorNode | null; gain: GainNode | null; interval: number | null }>({
    osc: null, gain: null, interval: null
  });

  // Play a beautiful background melody
  const startMusic = useCallback((volume: number = 0.5) => {
    if (musicNodes.current.interval) return;
    const ctx = getContext();
    
    const gain = ctx.createGain();
    gain.gain.value = volume * 0.15;
    gain.connect(ctx.destination);
    musicNodes.current.gain = gain;

    // Pleasant melody notes (C major pentatonic)
    const melody = [
      261.63, 293.66, 329.63, 392.00, 440.00, 523.25,
      440.00, 392.00, 329.63, 293.66, 261.63, 329.63,
      392.00, 440.00, 523.25, 587.33, 659.25, 587.33,
      523.25, 440.00, 392.00, 329.63, 293.66, 261.63
    ];
    let noteIdx = 0;

    const playNote = () => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = melody[noteIdx % melody.length];
      
      const noteGain = ctx.createGain();
      noteGain.gain.setValueAtTime(0.3, ctx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      
      osc.connect(noteGain);
      noteGain.connect(gain);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
      noteIdx++;
    };

    playNote();
    const id = window.setInterval(playNote, 500);
    musicNodes.current.interval = id;
  }, []);

  const stopMusic = useCallback(() => {
    if (musicNodes.current.interval) {
      clearInterval(musicNodes.current.interval);
      musicNodes.current.interval = null;
    }
    if (musicNodes.current.gain) {
      musicNodes.current.gain.gain.value = 0;
    }
  }, []);

  // Pleasant swish
  const playSwish = useCallback(() => {
    const ctx = getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  }, []);

  // Soft bounce
  const playBounce = useCallback(() => {
    const ctx = getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  }, []);

  // Pleasant crowd
  const playCrowd = useCallback(() => {
    const ctx = getContext();
    const duration = 1.0;
    const size = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < size; i++) {
      const t = i / ctx.sampleRate;
      const env = Math.min(t / 0.1, 1) * Math.max(0, 1 - (t - 0.3) / 0.7);
      data[i] = (Math.random() * 2 - 1) * env * 0.2;
    }
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 500;
    source.buffer = buffer;
    source.connect(filter);
    filter.connect(ctx.destination);
    source.start();
  }, []);

  // Whistle (for fouls only)
  const playWhistle = useCallback(() => {
    const ctx = getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  }, []);

  // Buzzer (subtle)
  const playBuzzer = useCallback(() => {
    const ctx = getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 150;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.8);
  }, []);

  return { startMusic, stopMusic, playSwish, playBounce, playCrowd, playWhistle, playBuzzer };
}