import { motion } from "framer-motion";
import { ArrowLeft, Crown, Leaf, Award, Sparkles, Calendar, MapPin, Users } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Product() {
  const features = [
    {
      icon: Leaf,
      title: "100% Dairy-Free",
      description: "Crafted with premium coconut cream for inclusive luxury"
    },
    {
      icon: Crown,
      title: "Legacy of Henri Christophe",
      description: "Honoring the king who defended Haiti's independence through resilient cultural heritage"
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Small-batch production ensuring exceptional taste and consistency"
    },
    {
      icon: Sparkles,
      title: "Smooth & Creamy",
      description: "Velvety texture that rivals traditional cream liqueurs"
    }
  ];

  const specifications = [
    { label: "Alcohol Content", value: "15% ABV" },
    { label: "Volume", value: "750ml" },
    { label: "Origin", value: "Haitian Heritage" },
    { label: "Base", value: "Premium Coconut Cream" },
    { label: "Serving Temp", value: "Chilled or Room Temperature" },
    { label: "Storage", value: "Cool, Dark Place" }
  ];

  const tastingNotes = [
    "Rich coconut cream with hints of vanilla",
    "Warm spices reminiscent of traditional Kremas",
    "Smooth, velvety mouthfeel",
    "Clean, satisfying finish"
  ];

  return (
    <div className="min-h-screen bg-luxury-gradient">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/">
          <Button variant="ghost" className="text-royal-gold hover:text-white mb-8">
            <ArrowLeft className="mr-2" size={20} />
            Back to Home
          </Button>
        </Link>

        {/* Hero Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block bg-royal-gold text-luxury-black px-6 py-2 rounded-full font-inter font-semibold text-sm mb-6">
            THE FIRST ROYAL DAIRY-FREE CREAM LIQUEUR
          </div>
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6">
            <span className="text-royal-gold">Krémétis</span> Premium
          </h1>
          <p className="font-inter text-xl text-gray-300 max-w-3xl mx-auto">
            Inspired by Henri Christophe, the king who built the Citadel and defended Haiti's independence. 
            A liquid symbol of resilience honoring cultural heritage through modern dairy-free luxury.
          </p>
        </motion.div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Product Image */}
          <motion.div
            className="flex justify-center lg:justify-start"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-royal-gold/20 rounded-3xl blur-2xl transform rotate-6"></div>
              <img 
                src="https://images.unsplash.com/photo-1569529465841-dfecdab7503b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=600" 
                alt="Krémétis Premium Cream Liqueur" 
                className="relative w-80 h-96 object-cover rounded-3xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-royal-gold text-luxury-black px-4 py-2 rounded-full font-inter font-bold text-sm">
                Coming Summer 2025
              </div>
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div>
              <h2 className="font-playfair text-3xl font-bold text-white mb-4">Product Details</h2>
              <p className="font-inter text-gray-300 text-lg leading-relaxed">
                HenRichLiquor honors Henri Christophe's legacy of freedom and resilience. Just as the king 
                built the Citadel with unshakeable strength, Krémétis stands as our modern fortress—
                reimagining traditional Haitian Kremas with revolutionary dairy-free coconut cream. 
                A taste of heritage reborn, celebrating the spirit that defended a nation's right to independence.
              </p>
            </div>

            {/* Pricing */}
            <div className="glass-morphism rounded-2xl p-6">
              <h3 className="font-playfair text-xl font-semibold text-white mb-4">Preorder Pricing</h3>
              <div className="flex items-baseline space-x-4 mb-4">
                <span className="text-4xl font-bold text-royal-gold">$49.99</span>
                <span className="text-gray-400 text-xl line-through">$89.99</span>
                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-inter">
                  Save $40
                </span>
              </div>
              <div className="space-y-2 text-gray-300 font-inter text-sm mb-6">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-royal-gold" />
                  Expected delivery: Summer 2025
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-royal-gold" />
                  Free shipping on all preorders
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-2 text-royal-gold" />
                  Limited first release - Join the Royal Circle
                </div>
              </div>
              <Link href="/preorder">
                <Button className="w-full bg-gold-gradient text-luxury-black font-semibold hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300">
                  Preorder Now - $49.99
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h2 className="font-playfair text-3xl font-bold text-center text-white mb-12">
            Why Choose <span className="text-royal-gold">Krémétis</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="glass-morphism rounded-2xl p-6 text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              >
                <feature.icon className="w-12 h-12 text-royal-gold mx-auto mb-4" />
                <h3 className="font-playfair text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="font-inter text-gray-300 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Specifications & Tasting Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Specifications */}
          <motion.div
            className="glass-morphism rounded-2xl p-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <h3 className="font-playfair text-2xl font-bold text-white mb-6">Specifications</h3>
            <div className="space-y-4">
              {specifications.map((spec, index) => (
                <div key={spec.label} className="flex justify-between items-center border-b border-royal-gold/20 pb-2">
                  <span className="font-inter text-gray-300">{spec.label}</span>
                  <span className="font-inter text-white font-semibold">{spec.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tasting Notes */}
          <motion.div
            className="glass-morphism rounded-2xl p-8"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <h3 className="font-playfair text-2xl font-bold text-white mb-6">Tasting Notes</h3>
            <div className="space-y-3">
              {tastingNotes.map((note, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-royal-gold rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="font-inter text-gray-300">{note}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-luxury-black/30 rounded-lg border border-royal-gold/20">
              <p className="font-inter text-gray-300 text-sm italic">
                "A revolutionary taste experience that honors tradition while embracing innovation. 
                The perfect balance of heritage and modernity in every sip."
              </p>
              <p className="font-inter text-royal-gold text-sm mt-2">— Master Distiller</p>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center glass-morphism rounded-3xl p-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <Crown className="w-16 h-16 text-royal-gold mx-auto mb-6" />
          <h2 className="font-playfair text-3xl font-bold text-white mb-4">
            Join the Royal Circle
          </h2>
          <p className="font-inter text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Be among the first to experience Krémétis. Secure your place in history as an early adopter 
            of the world's first royal dairy-free cream liqueur.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/preorder">
              <Button className="bg-gold-gradient text-luxury-black font-semibold px-8 py-3 hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300">
                Preorder Now
              </Button>
            </Link>
            <Link href="/#tasting-room">
              <Button variant="outline" className="border-royal-gold text-royal-gold hover:bg-royal-gold hover:text-luxury-black px-8 py-3">
                Experience Digital Tasting
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}