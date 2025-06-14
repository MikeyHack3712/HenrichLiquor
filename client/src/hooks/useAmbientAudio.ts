import { useState, useEffect, useRef, useCallback } from 'react';

interface AmbientAudioConfig {
  id: string;
  name: string;
  frequencies: number[];
  volumes: number[];
  fadeInDuration?: number;
  fadeOutDuration?: number;
}

export function useAmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSound, setCurrentSound] = useState<string>('');
  const [volume, setVolume] = useState(0.3);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodesRef = useRef<GainNode[]>([]);
  const masterGainRef = useRef<GainNode | null>(null);

  const soundConfigs: Record<string, AmbientAudioConfig> = {
    caribbean: {
      id: 'caribbean',
      name: 'Caribbean Breeze',
      frequencies: [220, 440, 660, 880, 1100], // Ocean wave frequencies
      volumes: [0.1, 0.08, 0.06, 0.04, 0.02],
      fadeInDuration: 2000,
      fadeOutDuration: 1500
    },
    distillery: {
      id: 'distillery',
      name: 'Master Distillery',
      frequencies: [110, 330, 550, 770, 990], // Warm, woody tones
      volumes: [0.12, 0.09, 0.07, 0.05, 0.03],
      fadeInDuration: 3000,
      fadeOutDuration: 2000
    },
    royal: {
      id: 'royal',
      name: 'Royal Chamber',
      frequencies: [165, 495, 825, 1155, 1485], // Elegant, classical tones
      volumes: [0.11, 0.08, 0.06, 0.04, 0.02],
      fadeInDuration: 2500,
      fadeOutDuration: 1800
    }
  };

  const initializeAudioContext = useCallback(async () => {
    if (!audioContextRef.current) {
      try {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        // Create master gain node
        masterGainRef.current = audioContextRef.current.createGain();
        masterGainRef.current.connect(audioContextRef.current.destination);
        masterGainRef.current.gain.value = volume;
      } catch (error) {
        console.warn('Web Audio API not supported');
        return false;
      }
    }
    
    if (audioContextRef.current.state === 'suspended') {
      await audioContextRef.current.resume();
    }
    
    return true;
  }, [volume]);

  const createAmbientSound = useCallback((config: AmbientAudioConfig) => {
    if (!audioContextRef.current || !masterGainRef.current) return;

    // Clear existing oscillators
    stopCurrentSound();

    const oscillators: OscillatorNode[] = [];
    const gainNodes: GainNode[] = [];

    config.frequencies.forEach((frequency, index) => {
      // Create oscillator
      const oscillator = audioContextRef.current!.createOscillator();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, audioContextRef.current!.currentTime);
      
      // Add subtle frequency modulation for more natural sound
      const lfo = audioContextRef.current!.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.1 + Math.random() * 0.3, audioContextRef.current!.currentTime);
      
      const lfoGain = audioContextRef.current!.createGain();
      lfoGain.gain.setValueAtTime(frequency * 0.01, audioContextRef.current!.currentTime);
      
      lfo.connect(lfoGain);
      lfoGain.connect(oscillator.frequency);
      
      // Create gain node for individual oscillator
      const gainNode = audioContextRef.current!.createGain();
      gainNode.gain.setValueAtTime(0, audioContextRef.current!.currentTime);
      
      // Connect oscillator to gain to master
      oscillator.connect(gainNode);
      gainNode.connect(masterGainRef.current!);
      
      // Fade in
      const fadeInTime = (config.fadeInDuration || 2000) / 1000;
      gainNode.gain.linearRampToValueAtTime(
        config.volumes[index] * volume, 
        audioContextRef.current!.currentTime + fadeInTime
      );
      
      // Start oscillators
      oscillator.start();
      lfo.start();
      
      oscillators.push(oscillator);
      gainNodes.push(gainNode);
    });

    oscillatorsRef.current = oscillators;
    gainNodesRef.current = gainNodes;
  }, [volume]);

  const stopCurrentSound = useCallback(() => {
    if (oscillatorsRef.current.length > 0) {
      const fadeOutTime = 1;
      const currentTime = audioContextRef.current?.currentTime || 0;
      
      gainNodesRef.current.forEach(gainNode => {
        gainNode.gain.linearRampToValueAtTime(0, currentTime + fadeOutTime);
      });
      
      setTimeout(() => {
        oscillatorsRef.current.forEach(oscillator => {
          try {
            oscillator.stop();
          } catch (error) {
            // Oscillator may already be stopped
          }
        });
        oscillatorsRef.current = [];
        gainNodesRef.current = [];
      }, fadeOutTime * 1000);
    }
  }, []);

  const playSound = useCallback(async (soundId: string) => {
    const initialized = await initializeAudioContext();
    if (!initialized) return false;

    const config = soundConfigs[soundId];
    if (!config) return false;

    if (isPlaying && currentSound === soundId) {
      stopCurrentSound();
      setIsPlaying(false);
      setCurrentSound('');
      return true;
    }

    createAmbientSound(config);
    setIsPlaying(true);
    setCurrentSound(soundId);
    return true;
  }, [isPlaying, currentSound, initializeAudioContext, createAmbientSound, stopCurrentSound]);

  const stopAllSounds = useCallback(() => {
    stopCurrentSound();
    setIsPlaying(false);
    setCurrentSound('');
  }, [stopCurrentSound]);

  const updateVolume = useCallback((newVolume: number) => {
    setVolume(newVolume);
    if (masterGainRef.current) {
      masterGainRef.current.gain.setValueAtTime(newVolume, audioContextRef.current?.currentTime || 0);
    }
  }, []);

  useEffect(() => {
    return () => {
      stopAllSounds();
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [stopAllSounds]);

  return {
    isPlaying,
    currentSound,
    volume,
    playSound,
    stopAllSounds,
    updateVolume,
    soundConfigs: Object.values(soundConfigs)
  };
}