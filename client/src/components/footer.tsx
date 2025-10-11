import { Crown, Mail, Phone, MapPin, AtSign } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socialLinks = [
    { icon: "fab fa-instagram", href: "#", label: "Instagram" },
    { icon: "fab fa-facebook", href: "#", label: "Facebook" },
    { icon: "fab fa-youtube", href: "#", label: "YouTube" },
    { icon: "fab fa-tiktok", href: "#", label: "TikTok" }
  ];

  const quickLinks = [
    { label: "Home", id: "home" },
    { label: "Our Story", id: "story" },
    { label: "Krémétis", id: "product" },
    { label: "Royal Stories", id: "stories" }
  ];

  const contactInfo = [
    { icon: AtSign, text: "general@henrichliquor.com" },
    { icon: Phone, text: "+1 (213) 649-3133" },
    { icon: MapPin, text: "Los Angeles, CA" }
  ];

  return (
    <footer id="contact" className="bg-luxury-black py-16 border-t border-royal-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <motion.div 
            className="col-span-1 md:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <Crown className="text-royal-gold text-3xl" />
              <span className="font-playfair text-3xl font-bold text-white">Henrich Liquor</span>
            </div>
            <p className="font-inter text-gray-300 mb-6 max-w-md">
              Honoring Henri Christophe's legacy of freedom and resilience. More than a liquor company—we are a symbol of cultural heritage and the unbreakable spirit of a nation.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-royal-gold rounded-full flex items-center justify-center hover:bg-champagne transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <i className={`${social.icon} text-luxury-black`}></i>
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair text-xl font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 font-inter text-gray-300">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="hover:text-royal-gold transition-colors duration-300 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair text-xl font-semibold text-white mb-4">Contact</h3>
            <div className="space-y-2 font-inter text-gray-300">
              {contactInfo.map((contact, index) => {
                const isEmail = contact.text.includes('@');
                const isPhone = contact.text.includes('(');
                
                if (isEmail) {
                  return (
                    <a 
                      key={index} 
                      href={`mailto:${contact.text}`}
                      className="flex items-center hover:text-royal-gold transition-colors duration-300 cursor-pointer"
                    >
                      <contact.icon className="text-royal-gold mr-3 w-5 h-5" />
                      {contact.text}
                    </a>
                  );
                } else if (isPhone) {
                  return (
                    <a 
                      key={index} 
                      href={`tel:${contact.text.replace(/[^\d]/g, '')}`}
                      className="flex items-center hover:text-royal-gold transition-colors duration-300 cursor-pointer"
                    >
                      <contact.icon className="text-royal-gold mr-3 w-5 h-5" />
                      {contact.text}
                    </a>
                  );
                } else {
                  return (
                    <p key={index} className="flex items-center">
                      <contact.icon className="text-royal-gold mr-3 w-5 h-5" />
                      {contact.text}
                    </p>
                  );
                }
              })}
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="border-t border-royal-gold/20 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-inter text-gray-400 text-sm mb-4 md:mb-0">
              &copy; 2024 Henrich Liquor. All rights reserved. Drink responsibly.
            </p>
            <div className="flex space-x-6 font-inter text-gray-400 text-sm">
              <a href="#" className="hover:text-royal-gold transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-royal-gold transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-royal-gold transition-colors duration-300">Age Verification</a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
