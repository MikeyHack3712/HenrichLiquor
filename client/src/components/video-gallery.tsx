import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Play, Crown } from "lucide-react";

export default function VideoGallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const mainVideos = [
    {
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      title: "The Crown Series: Episode 1",
      description: "Discover the ancient origins of Kremas and how it inspired our royal blend.",
      exclusive: true
    },
    {
      image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      title: "Behind the Crown",
      description: "An intimate vlog about rediscovering your inner royalty through life's journey.",
      exclusive: true
    }
  ];

  const smallVideos = [
    {
      image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      title: "Royal Mixology",
      description: "Master the art of royal cocktails"
    },
    {
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      title: "Tasting Journey",
      description: "Experience the royal flavors"
    },
    {
      image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      title: "Crown Stories",
      description: "Personal tales of royalty"
    }
  ];

  const handleVideoClick = (title: string) => {
    // In a real implementation, this would open a video player
    alert(`🎬 Opening: ${title}\n\nNote: In the actual implementation, this would open a custom video player with the selected content.`);
  };

  return (
    <section id="stories" className="py-20 bg-charcoal" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-6">
            Royal <span className="text-royal-gold">Stories</span>
          </h2>
          <p className="font-inter text-xl text-gray-300 max-w-3xl mx-auto">
            Join our exclusive community of royal subscribers. Watch vlogs, mini-movies, and behind-the-scenes content that celebrates your regal journey.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {mainVideos.map((video, index) => (
            <motion.div 
              key={video.title}
              className="relative group cursor-pointer"
              onClick={() => handleVideoClick(video.title)}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.2 }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img 
                  src={video.image}
                  alt={video.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-luxury-black/40 group-hover:bg-luxury-black/20 transition-all duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    className="w-16 h-16 bg-royal-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="text-luxury-black text-xl ml-1" />
                  </motion.div>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="font-playfair text-2xl font-semibold text-white mb-2">{video.title}</h3>
                <p className="font-inter text-gray-300">{video.description}</p>
                {video.exclusive && (
                  <div className="flex items-center mt-4 text-royal-gold">
                    <Crown className="mr-2 w-4 h-4" />
                    <span className="font-inter text-sm">Exclusive for Royal Subscribers</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {smallVideos.map((video, index) => (
            <motion.div 
              key={video.title}
              className="relative group cursor-pointer"
              onClick={() => handleVideoClick(video.title)}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
            >
              <div className="relative overflow-hidden rounded-xl">
                <img 
                  src={video.image}
                  alt={video.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-luxury-black/40 group-hover:bg-luxury-black/20 transition-all duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    className="w-12 h-12 bg-royal-gold rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="text-luxury-black ml-1" />
                  </motion.div>
                </div>
              </div>
              <div className="mt-4">
                <h4 className="font-playfair text-lg font-semibold text-white">{video.title}</h4>
                <p className="font-inter text-sm text-gray-300 mt-1">{video.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
