import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Plateforme': ['À propos', 'Fonctionnalités', 'Tarifs', 'Contact'],
    'Support': ['Centre d\'aide', 'Documentation', 'FAQ', 'Assistance'],
    'Légal': ['Mentions légales', 'Confidentialité', 'CGU', 'RGPD']
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼' },
    { name: 'Twitter', icon: '🐦' },
    { name: 'Facebook', icon: '📘' }
  ];

  return (
    <footer className="bg-[#002D62] text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00AEEF] to-white rounded-lg flex items-center justify-center">
                <span className="text-[#002D62] font-bold text-xl">I</span>
              </div>
              <span className="text-xl font-bold">InvitEvents</span>
            </div>
            <p className="text-gray-300 text-sm">
              Plateforme de gestion d'invitations pour événements officiels et diplomatiques.
            </p>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="font-bold text-lg mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.button
                      type="button"
                      whileHover={{ x: 5 }}
                      className="text-gray-300 hover:text-white transition-colors text-sm block bg-transparent border-none cursor-pointer text-left w-full"
                    >
                      {link}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-300 text-sm">
              © {currentYear} InvitEvents. Tous droits réservés.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.button
                  key={social.name}
                  type="button"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-xl border-none cursor-pointer"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
