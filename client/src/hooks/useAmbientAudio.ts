import { useState, useRef, useCallback, useEffect } from 'react';

interface AmbientAudioConfig {
  id: string;
  name: string;
  audioUrl?: string;
}

export function useAmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSound, setCurrentSound] = useState<string>('');
  const [volume, setVolume] = useState(0.3);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);

  const soundConfigs: Record<string, AmbientAudioConfig> = {
    loveMoment: {
      id: 'loveMoment',
      name: 'Love in the Moment',
      audioUrl: '/sounds/love-in-the-moment.wav'
    },
    rasinMwen: {
      id: 'rasinMwen',
      name: 'Rasin Mwen',
      audioUrl: '/sounds/rasin-mwen-mastered.wav'
    },
    caribbean: {
      id: 'caribbean',
      name: 'Caribbean Breeze',
      audioUrl: ''
    },
    distillery: {
      id: 'distillery',
      name: 'Master Distillery',
      audioUrl: ''
    }
  };

  const playSound = useCallback(async (soundId: string) => {
    const config = soundConfigs[soundId];
    if (!config) return false;

    // If same sound is playing, stop it
    if (isPlaying && currentSound === soundId) {
      if (audioElementRef.current) {
        audioElementRef.current.pause();
      }
      setIsPlaying(false);
      setCurrentSound('');
      return true;
    }

    // Stop current audio if playing
    if (audioElementRef.current) {
      audioElementRef.current.pause();
    }

    // Only play if we have an audio URL
    if (config.audioUrl) {
      try {
        const audio = new Audio(config.audioUrl);
        audio.loop = true;
        audio.volume = volume;
        audioElementRef.current = audio;
        
        await audio.play();
        setIsPlaying(true);
        setCurrentSound(soundId);
        return true;
      } catch (error) {
        console.warn('Audio playback failed:', error);
        return false;
      }
    }

    return false;
  }, [isPlaying, currentSound, volume]);

  const stopAllSounds = useCallback(() => {
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      audioElementRef.current = null;
    }
    setIsPlaying(false);
    setCurrentSound('');
  }, []);

  const updateVolume = useCallback((newVolume: number) => {
    setVolume(newVolume);
    if (audioElementRef.current) {
      audioElementRef.current.volume = newVolume;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (audioElementRef.current) {
        audioElementRef.current.pause();
      }
    };
  }, []);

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