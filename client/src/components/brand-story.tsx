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
            The <span className="text-royal-gold">Revolutionary</span> Heritage
          </h2>
          <p className="font-inter text-xl text-gray-300 max-w-3xl mx-auto">
            Born from the rich traditions of Haitian Kremas, Krémétis revolutionizes centuries of Caribbean excellence with the world's first dairy-free coconut cream liqueur - inclusive luxury for everyone.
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
                  title: "Revolutionary Heritage",
                  description: "Honoring authentic Haitian Kremas tradition while breaking barriers with the world's first dairy-free coconut cream liqueur."
                },
                {
                  icon: Gem,
                  title: "Inclusive Luxury",
                  description: "Premium Caribbean rum, rich coconut cream, and authentic spices create a royal experience for vegans and lactose-intolerant alike."
                },
                {
                  icon: Star,
                  title: "For Everyone",
                  description: "True luxury means everyone can enjoy heritage. Your crown was never lost, and now everyone can claim it."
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
