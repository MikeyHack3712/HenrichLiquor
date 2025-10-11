import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Crown, ChevronDown } from "lucide-react";

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

export default function HeroSection() {
  return (
    <section id="home" className="min-h-screen bg-luxury-gradient relative overflow-hidden flex items-center">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 border border-royal-gold rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 border border-royal-gold rounded-full" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-royal-gold rounded-full opacity-50" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="text-center lg:text-left"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.div 
              className="flex items-center justify-center lg:justify-start mb-6"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Crown className="text-royal-gold text-4xl mr-4" />
              <span className="font-cormorant text-xl text-champagne">Inspired by Henri Christophe</span>
            </motion.div>
            
            <motion.h1 
              className="font-playfair text-5xl md:text-7xl font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="text-white">The Liquid Symbol</span>
              <span className="text-shine block">of Resilience</span>
            </motion.h1>
            
            <motion.p 
              className="font-inter text-xl text-white mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              HenRichLiquor honors Henri Christophe—the Haitian king who built the Citadel and defended a nation's right to independence. More than a liquor company, we are a celebration of cultural heritage and the unbreakable spirit of freedom. Krémétis, our flagship creation, reimagines traditional Kremas with the same revolutionary pride that shaped a nation.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <a href="/preorder">
                <Button
                  className="bg-gold-gradient text-luxury-black px-8 py-4 rounded-lg font-inter font-semibold hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300 transform hover:-translate-y-1"
                >
                  Preorder Krémétis
                </Button>
              </a>
              <Button
                variant="outline"
                onClick={() => scrollToSection("stories")}
                className="border-2 border-royal-gold text-royal-gold px-8 py-4 rounded-lg font-inter font-semibold hover:bg-royal-gold hover:text-luxury-black transition-all duration-300"
              >
                Watch Our Story
              </Button>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="relative animate-float">
              <img 
                src="https://images.unsplash.com/photo-1569529465841-dfecdab7503b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=600" 
                alt="Krémétis Premium Dairy-Free Coconut Cream Liquor Bottle" 
                className="w-80 h-auto drop-shadow-2xl" 
              />
              <div className="absolute -inset-4 bg-royal-gold/20 rounded-full blur-xl" />
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="text-royal-gold text-2xl" />
        </motion.div>
      </div>
    </section>
  );
}