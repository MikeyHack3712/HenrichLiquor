import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Volume2, VolumeX, Play, Pause, Wine, Sparkles, Waves, Music } from "lucide-react";
import { Slider } from "@/components/ui/slider";

interface AmbientSound {
  id: string;
  name: string;
  icon: any;
  description: string;
  color: string;
  audioUrl?: string;
}

export default function DigitalTastingRoom() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSound, setCurrentSound] = useState<string>('');
  const [volume, setVolume] = useState([0.3]);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);

  const ambientSounds: AmbientSound[] = [
    {
      id: 'loveMoment',
      name: 'Love in the Moment',
      icon: Sparkles,
      description: 'Original composition by our master creator - intimate and luxurious',
      color: 'from-royal-gold to-champagne',
      audioUrl: '/sounds/love-in-the-moment.wav'
    },
    {
      id: 'rasinMwen',
      name: 'Rasin Mwen',
      icon: Sparkles,
      description: 'Soulful Haitian masterpiece - deep roots and cultural essence',
      color: 'from-emerald-600 to-green-500',
      audioUrl: '/sounds/rasin-mwen-mastered.wav'
    },
    {
      id: 'caribbean',
      name: 'Caribbean Breeze',
      icon: Waves,
      description: 'Gentle ocean waves and tropical atmosphere',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      id: 'distillery',
      name: 'Master Distillery',
      icon: Wine,
      description: 'Authentic distillery ambiance with subtle craft sounds',
      color: 'from-amber-600 to-yellow-500'
    }
  ];

  const tastingNotes = [
    {
      stage: "Visual",
      description: "Rich golden amber with luxurious clarity",
      tips: "Notice the beautiful coconut cream consistency and golden hue"
    },
    {
      stage: "Aroma", 
      description: "Coconut cream, vanilla, warm cinnamon, Caribbean spices",
      tips: "Swirl gently and breathe in the tropical heritage"
    },
    {
      stage: "First Taste",
      description: "Silky dairy-free coconut cream with premium aged rum",
      tips: "Let it coat your palate, notice the smooth texture"
    },
    {
      stage: "Finish",
      description: "Long, warming finish with spices and Haitian heritage",
      tips: "Savor the complexity and cultural depth"
    }
  ];

  const playSound = useCallback(async (soundId: string) => {
    const sound = ambientSounds.find(s => s.id === soundId);
    if (!sound || !sound.audioUrl) return;

    // If same sound is playing, stop it
    if (isPlaying && currentSound === soundId) {
      if (audioElementRef.current) {
        audioElementRef.current.pause();
      }
      setIsPlaying(false);
      setCurrentSound('');
      return;
    }

    // Stop current audio if playing
    if (audioElementRef.current) {
      audioElementRef.current.pause();
    }

    try {
      const audio = new Audio(sound.audioUrl);
      audio.loop = true;
      audio.volume = volume[0];
      audioElementRef.current = audio;
      
      await audio.play();
      setIsPlaying(true);
      setCurrentSound(soundId);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }, [isPlaying, currentSound, volume, ambientSounds]);

  const stopAllSounds = useCallback(() => {
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      audioElementRef.current = null;
    }
    setIsPlaying(false);
    setCurrentSound('');
  }, []);

  const handleVolumeChange = useCallback((newVolume: number[]) => {
    setVolume(newVolume);
    if (audioElementRef.current) {
      audioElementRef.current.volume = newVolume[0];
    }
  }, []);

  return (
    <section id="tasting-room" className="py-20 bg-gradient-to-br from-luxury-black via-charcoal to-luxury-black relative overflow-hidden" ref={ref}>
      {/* Ambient Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/6 w-32 h-32 bg-royal-gold rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-champagne rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-royal-gold rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-6">
            Digital <span className="text-royal-gold">Tasting Room</span>
          </h2>
          <p className="font-inter text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Experience Krémétis through an immersive sensory journey. Close your eyes, listen to the ambiance, and imagine the perfect tasting experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Ambient Sound Controls */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Card className="glass-morphism border-royal-gold/20">
              <CardContent className="p-8">
                <h3 className="font-playfair text-3xl font-semibold text-white mb-6 flex items-center">
                  <Volume2 className="mr-3 text-royal-gold" />
                  Ambient Atmosphere
                </h3>
                
                <div className="space-y-4 mb-8">
                  {ambientSounds.map((sound) => (
                    <motion.div
                      key={sound.id}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                        currentSound === sound.id && isPlaying 
                          ? 'border-royal-gold bg-royal-gold/10' 
                          : sound.audioUrl 
                            ? 'border-gray-600 hover:border-royal-gold/50'
                            : 'border-gray-800 opacity-50 cursor-not-allowed'
                      }`}
                      onClick={() => sound.audioUrl && playSound(sound.id)}
                      whileHover={sound.audioUrl ? { scale: 1.02 } : {}}
                      whileTap={sound.audioUrl ? { scale: 0.98 } : {}}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${sound.color} flex items-center justify-center`}>
                          <sound.icon className="text-white text-xl" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white font-semibold flex items-center">
                            {sound.name}
                            {(sound.id === 'loveMoment' || sound.id === 'rasinMwen') && (
                              <span className="ml-2 text-xs bg-royal-gold text-luxury-black px-2 py-1 rounded-full">
                                ORIGINAL
                              </span>
                            )}
                          </h4>
                          <p className="text-gray-400 text-sm">{sound.description}</p>
                          {!sound.audioUrl && (
                            <p className="text-gray-500 text-xs italic">Coming soon</p>
                          )}
                        </div>
                        <div className="text-royal-gold">
                          {sound.audioUrl && currentSound === sound.id && isPlaying ? <Pause /> : <Play />}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold">Volume</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={stopAllSounds}
                      className="text-royal-gold hover:text-white"
                    >
                      <VolumeX className="mr-2" size={16} />
                      Stop All
                    </Button>
                  </div>
                  <Slider
                    value={volume}
                    onValueChange={handleVolumeChange}
                    max={1}
                    step={0.1}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Tasting Guide */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Card className="glass-morphism border-royal-gold/20">
              <CardContent className="p-8">
                <h3 className="font-playfair text-3xl font-semibold text-white mb-6 flex items-center">
                  <Wine className="mr-3 text-royal-gold" />
                  Tasting Guide
                </h3>
                
                <div className="space-y-6">
                  {tastingNotes.map((note, index) => (
                    <motion.div
                      key={note.stage}
                      className="border-l-4 border-royal-gold pl-6 py-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.6, delay: 0.7 + index * 0.2 }}
                    >
                      <h4 className="text-royal-gold font-semibold text-lg mb-2">
                        {index + 1}. {note.stage}
                      </h4>
                      <p className="text-white mb-2">{note.description}</p>
                      <p className="text-gray-400 text-sm italic">{note.tips}</p>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="mt-8 p-6 bg-royal-gold/10 rounded-lg border border-royal-gold/30"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.8, delay: 1.5 }}
                >
                  <h4 className="text-royal-gold font-semibold mb-2">Pro Tip</h4>
                  <p className="text-gray-300 text-sm">
                    Krémétis is best enjoyed at room temperature or slightly chilled. The dairy-free coconut cream base 
                    allows for a smoother, more consistent texture that enhances the traditional Kremas experience 
                    for everyone to enjoy.
                  </p>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Virtual Tasting Experience */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="glass-morphism rounded-2xl p-12 border border-royal-gold/20">
            <h3 className="font-playfair text-3xl font-semibold text-white mb-6">
              Complete the Experience
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Ready to taste the world's first dairy-free coconut cream liqueur? Reserve your bottle 
              and be among the first to experience this revolutionary Haitian heritage.
            </p>
            <a href="/preorder">
              <Button className="bg-gold-gradient text-luxury-black px-8 py-4 rounded-lg font-inter font-semibold hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300 transform hover:-translate-y-1">
                Preorder Krémétis - $49.99
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}