import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg p-6 cursor-pointer group"
    >
      <div className="flex items-center justify-between mb-4">
        <motion.div
          className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-2xl`}
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          {icon}
        </motion.div>
        <motion.div
          className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-blue-50 transition-colors"
          whileHover={{ rotate: 90 }}
        >
          <span className="text-gray-400 group-hover:text-[#00AEEF]">→</span>
        </motion.div>
      </div>
      <h3 className="text-gray-600 text-sm font-medium mb-2">{title}</h3>
      <motion.p
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3, delay: delay + 0.2 }}
        className="text-3xl font-bold text-[#002D62]"
      >
        {value}
      </motion.p>
    </motion.div>
  );
};

export default StatCard;
