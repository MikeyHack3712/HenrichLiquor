import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Crown, Gem, Star } from "lucide-react";

export default function BrandStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="story" className="py-20 bg-charcoal relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-6">
            Forged in the Spirit of <span className="text-royal-gold">Henri Christophe</span>
          </h2>
          <p className="font-inter text-xl text-gray-300 max-w-3xl mx-auto">
            Henri Christophe built the Citadel—an unshakeable fortress symbolizing Haiti's freedom and the resilience of a people who refused to be broken. HenRichLiquor carries this same spirit forward, honoring cultural heritage through Krémétis, our modern reimagining of traditional Kremas.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1551538827-9c037cb4f32a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Elegant glassware showcasing Krémétis cream liquor" 
              className="w-full rounded-2xl shadow-2xl" 
            />
          </motion.div>
          
          <motion.div 
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="space-y-8">
              {[
                {
                  icon: Crown,
                  title: "Legacy of Freedom",
                  description: "Henri Christophe defended Haiti's independence with unwavering strength. We honor that legacy by celebrating Haitian tradition through Krémétis—a taste of heritage reborn."
                },
                {
                  icon: Gem,
                  title: "Symbol of Resilience",
                  description: "Just as the Citadel stood unshakeable, HenRichLiquor embodies the resilience and pride of a culture that refused to surrender its spirit."
                },
                {
                  icon: Star,
                  title: "Cultural Rebirth",
                  description: "We create a new legacy while honoring the past. Krémétis reimagines traditional Kremas with the same visionary spirit that built a nation."
                }
              ].map((item, index) => (
                <motion.div 
                  key={item.title}
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.2 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-royal-gold rounded-full flex items-center justify-center">
                    <item.icon className="text-luxury-black text-xl" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="font-inter text-gray-300">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
