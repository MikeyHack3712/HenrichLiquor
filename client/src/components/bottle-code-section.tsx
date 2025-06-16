import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "wouter";
import { Gift, Trophy, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function BottleCodeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const prizes = [
    {
      icon: Star,
      title: "Exclusive Discounts",
      description: "Up to 20% off future purchases",
      color: "from-green-500 to-green-400"
    },
    {
      icon: Gift,
      title: "Premium Merchandise",
      description: "Royal Krémétis branded items",
      color: "from-blue-500 to-blue-400"
    },
    {
      icon: Trophy,
      title: "VIP Experiences",
      description: "Distillery tours and tastings",
      color: "from-royal-gold to-yellow-400"
    }
  ];

  return (
    <section 
      id="bottle-code" 
      className="relative py-24 bg-luxury-black overflow-hidden"
      ref={ref}
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-royal-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-royal-gold/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-6">
            Won a <span className="text-royal-gold">Prize</span>?
          </h2>
          <p className="font-inter text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Found a code inside your Krémétis bottle? Enter it to discover your exclusive reward from the Royal Circle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Prize Categories */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="font-playfair text-3xl font-semibold text-white mb-8">
              Possible Rewards
            </h3>
            
            {prizes.map((prize, index) => (
              <motion.div
                key={prize.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="flex items-center space-x-4 p-4 rounded-lg bg-luxury-black/30 border border-gray-800 hover:border-royal-gold/30 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${prize.color} flex items-center justify-center`}>
                  <prize.icon className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-white">{prize.title}</h4>
                  <p className="text-gray-400 text-sm">{prize.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Card className="glass-morphism border-royal-gold/20 overflow-hidden">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-r from-royal-gold to-yellow-400 rounded-full flex items-center justify-center mb-4">
                    <Gift className="text-luxury-black" size={32} />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-white mb-2">
                    Enter Your Code
                  </h3>
                  <p className="text-gray-300 mb-6">
                    Look inside your Krémétis bottle cap or neck label for your unique verification code.
                  </p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="text-left space-y-2">
                    <div className="flex items-center space-x-2 text-gray-300">
                      <div className="w-4 h-4 bg-royal-gold rounded-full flex-shrink-0"></div>
                      <span className="text-sm">Check bottle cap or neck</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-300">
                      <div className="w-4 h-4 bg-royal-gold rounded-full flex-shrink-0"></div>
                      <span className="text-sm">Enter code exactly as shown</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-300">
                      <div className="w-4 h-4 bg-royal-gold rounded-full flex-shrink-0"></div>
                      <span className="text-sm">Claim your royal reward</span>
                    </div>
                  </div>
                </div>

                <Link href="/bottle-code">
                  <Button className="w-full bg-gold-gradient text-luxury-black font-semibold py-3 rounded-lg hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300 transform hover:-translate-y-1">
                    Verify Your Code
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>

                <p className="text-xs text-gray-500 mt-4">
                  * Codes are single-use only. See terms and conditions for details.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Sample Codes for Testing */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gray-900/50 border border-gray-700 rounded-lg p-6">
            <h4 className="font-semibold text-white mb-3">Test Codes (Demo Only)</h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm">
              <code className="bg-royal-gold/10 text-royal-gold px-2 py-1 rounded">HENRICH2025</code>
              <code className="bg-blue-500/10 text-blue-400 px-2 py-1 rounded">ROYAL001</code>
              <code className="bg-yellow-500/10 text-yellow-400 px-2 py-1 rounded">GRAND777</code>
              <code className="bg-green-500/10 text-green-400 px-2 py-1 rounded">LUCKY123</code>
              <code className="bg-gray-500/10 text-gray-400 px-2 py-1 rounded">NOWIN999</code>
            </div>
            <p className="text-xs text-gray-500 mt-2">Use these codes to test the verification system</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}