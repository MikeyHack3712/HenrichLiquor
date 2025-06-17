import { useState, useEffect } from "react";
import { Crown, Menu, X, User, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { user, isAuthenticated, logout, isLoggingOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "glass-morphism" : "bg-charcoal/80"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div 
            className="flex items-center space-x-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Crown className="text-royal-gold text-2xl" />
            <span className="font-playfair text-2xl font-bold text-white">Henrich Liquor</span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            {location === "/" && [
              { label: "Home", id: "home" },
              { label: "Our Story", id: "story" },
              { label: "Krémétis", id: "product" },
              { label: "Tasting Room", id: "tasting-room" },
              { label: "Royal Stories", id: "stories" },
              { label: "Contact", id: "contact" },
            ].map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-white hover:text-royal-gold transition-colors duration-300 font-inter"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {item.label}
              </motion.button>
            ))}
            
            {/* Bottle Code Link for other pages */}
            {location !== "/" && (
              <Link href="/bottle-code">
                <Button
                  variant="ghost"
                  className="text-white hover:text-royal-gold transition-colors duration-300 font-inter"
                >
                  Bottle Code
                </Button>
              </Link>
            )}
            
            {/* Authentication Controls */}
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-white">
                    <User size={18} className="text-royal-gold" />
                    <span className="font-inter text-sm">
                      {user?.firstName} {user?.lastName}
                    </span>
                  </div>
                  <Button
                    onClick={logout}
                    disabled={isLoggingOut}
                    variant="outline"
                    size="sm"
                    className="border-royal-gold/30 text-white hover:bg-royal-gold hover:text-luxury-black transition-all duration-300"
                  >
                    <LogOut size={16} className="mr-2" />
                    {isLoggingOut ? "Signing Out..." : "Sign Out"}
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link href="/login">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-royal-gold text-royal-gold hover:bg-royal-gold hover:text-luxury-black transition-all duration-300 font-medium"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button
                      size="sm"
                      className="bg-gold-gradient text-luxury-black hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300"
                    >
                      Join Royal Circle
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>

          <button
            className="md:hidden text-white text-xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden glass-morphism"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-6 space-y-4">
              {location === "/" && [
                { label: "Home", id: "home" },
                { label: "Our Story", id: "story" },
                { label: "Krémétis", id: "product" },
                { label: "Royal Stories", id: "stories" },
                { label: "Contact", id: "contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left text-white hover:text-royal-gold transition-colors duration-300 font-inter py-2"
                >
                  {item.label}
                </button>
              ))}
              
              {/* Mobile Authentication Controls */}
              <div className="pt-4 border-t border-royal-gold/20">
                {isAuthenticated ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-white">
                      <User size={18} className="text-royal-gold" />
                      <span className="font-inter text-sm">
                        {user?.firstName} {user?.lastName}
                      </span>
                    </div>
                    <Button
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      disabled={isLoggingOut}
                      variant="outline"
                      size="sm"
                      className="w-full border-royal-gold/30 text-white hover:bg-royal-gold hover:text-luxury-black transition-all duration-300"
                    >
                      <LogOut size={16} className="mr-2" />
                      {isLoggingOut ? "Signing Out..." : "Sign Out"}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link href="/login">
                      <Button
                        onClick={() => setIsMobileMenuOpen(false)}
                        variant="outline"
                        size="sm"
                        className="w-full border-royal-gold text-royal-gold hover:bg-royal-gold hover:text-luxury-black transition-all duration-300 font-medium"
                      >
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button
                        onClick={() => setIsMobileMenuOpen(false)}
                        size="sm"
                        className="w-full bg-gold-gradient text-luxury-black hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300"
                      >
                        Join Royal Circle
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
