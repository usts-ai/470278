import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#002D62] to-[#00AEEF] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">I</span>
            </div>
            <span className="text-xl md:text-2xl font-bold text-[#002D62]">
              InvitEvents
            </span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {['Tableau de bord', 'Événements', 'Invités', 'Paramètres'].map(
              (item, index) => (
                <motion.button
                  key={item}
                  type="button"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                  className="text-[#002D62] font-medium hover:text-[#00AEEF] transition-colors relative group bg-transparent border-none cursor-pointer"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00AEEF] group-hover:w-full transition-all duration-300"></span>
                </motion.button>
              )
            )}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 rounded-lg bg-[#002D62] text-white font-medium hover:bg-[#001f42] transition-colors"
            >
              Nouvel événement
            </motion.button>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-[#002D62] to-[#00AEEF] flex items-center justify-center cursor-pointer"
            >
              <span className="text-white font-bold">A</span>
            </motion.div>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#002D62] text-2xl"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 space-y-4 pb-4"
          >
            {['Tableau de bord', 'Événements', 'Invités', 'Paramètres'].map(
              (item) => (
                <button
                  key={item}
                  type="button"
                  className="block w-full text-left text-[#002D62] font-medium py-2 bg-transparent border-none cursor-pointer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </button>
              )
            )}
            <button className="w-full px-6 py-2 rounded-lg bg-[#002D62] text-white font-medium">
              Nouvel événement
            </button>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;
