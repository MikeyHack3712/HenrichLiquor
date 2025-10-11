import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function ProductShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const tastingNotes = [
    {
      category: "Aroma",
      description: "Rich coconut cream, vanilla, and warm cinnamon with authentic Caribbean spices"
    },
    {
      category: "Taste", 
      description: "Silky dairy-free coconut cream perfectly balanced with premium aged rum and traditional Kremas spices"
    },
    {
      category: "Finish",
      description: "Long, luxurious finish with warming spices, coconut sweetness, and Haitian heritage"
    },
    {
      category: "Heritage",
      description: "Reimagining traditional Haitian Kremas with the revolutionary spirit of Henri Christophe—dairy-free luxury for all"
    }
  ];

  const productDetails = [
    { label: "ABV", value: "15%" },
    { label: "Volume", value: "750ml" },
    { label: "Origin", value: "Haiti" },
    { label: "Grade", value: "Premium" }
  ];

  return (
    <section id="product" className="py-20 bg-luxury-gradient relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border border-royal-gold rounded-full" />
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-royal-gold rounded-full" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block bg-royal-gold text-luxury-black px-6 py-2 rounded-full font-inter font-semibold text-sm mb-4">
            COMING SOON
          </div>
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="text-royal-gold">Krémétis</span> — Heritage Reborn
          </h2>
          <p className="font-inter text-xl text-gray-300 max-w-3xl mx-auto">
            A modern reimagining of traditional Haitian Kremas, crafted with the same pride and strength that built the Citadel. Dairy-free luxury honoring our past, creating our future.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div 
            className="lg:col-span-1 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1569529465841-dfecdab7503b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=600" 
                alt="Krémétis Premium Cream Liquor - Limited Edition" 
                className="w-80 h-auto transition-transform duration-500 group-hover:scale-105" 
              />
              <div className="absolute -inset-8 bg-royal-gold/10 rounded-full blur-2xl group-hover:bg-royal-gold/20 transition-all duration-500" />
            </div>
          </motion.div>
          
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              className="glass-morphism rounded-2xl p-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <h3 className="font-playfair text-3xl font-semibold text-white mb-4">Tasting Notes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tastingNotes.map((note, index) => (
                  <motion.div 
                    key={note.category}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                    transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                  >
                    <h4 className="font-inter font-semibold text-royal-gold mb-2">{note.category}</h4>
                    <p className="text-gray-300">{note.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              className="glass-morphism rounded-2xl p-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <h3 className="font-playfair text-3xl font-semibold text-white mb-6">Reserve Your Bottle</h3>
              <div className="space-y-6">
                <div className="bg-luxury-black/30 rounded-lg p-6 border border-royal-gold/20">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h4 className="font-playfair text-xl text-white">Krémétis Premium Edition</h4>
                      <p className="text-gray-300 text-sm">750ml | 15% ABV | Dairy-Free Coconut | Limited First Release</p>
                      <p className="text-royal-gold text-xs mt-1">✓ Vegan ✓ Lactose-Free ✓ First of Its Kind</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-royal-gold">$49.99</div>
                      <div className="text-gray-400 text-sm line-through">$89.99</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-300 mb-4">
                    Expected delivery: Summer 2025
                  </div>
                  <div className="space-y-3">
                    <a href="/product">
                      <button className="w-full bg-royal-gold/20 border border-royal-gold text-royal-gold py-3 rounded-lg font-inter font-semibold hover:bg-royal-gold hover:text-luxury-black transition-all duration-300 transform hover:-translate-y-1">
                        View Product Details
                      </button>
                    </a>
                    <a href="/preorder">
                      <button className="w-full bg-gold-gradient text-luxury-black py-3 rounded-lg font-inter font-semibold hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300 transform hover:-translate-y-1">
                        Preorder Now - $49.99
                      </button>
                    </a>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm">
                  {productDetails.map((detail, index) => (
                    <motion.div 
                      key={detail.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                      className="text-center"
                    >
                      <div className="text-lg font-bold text-royal-gold">{detail.value}</div>
                      <div className="text-gray-300 font-inter">{detail.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
