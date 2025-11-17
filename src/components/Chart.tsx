import React from 'react';
import { motion } from 'framer-motion';

interface ChartData {
  labels: string[];
  confirmed: number[];
  pending: number[];
}

interface ChartProps {
  data: ChartData;
}

const Chart: React.FC<ChartProps> = ({ data }) => {
  const maxValue = Math.max(...data.confirmed, ...data.pending) * 1.2;

  return (
    <div className="h-64 flex items-end justify-between gap-2">
      {data.labels.map((label, index) => {
        const confirmedHeight = (data.confirmed[index] / maxValue) * 100;
        const pendingHeight = (data.pending[index] / maxValue) * 100;

        return (
          <div key={label} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full h-48 flex items-end gap-1 relative">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${confirmedHeight}%` }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="w-full bg-gradient-to-t from-[#002D62] to-[#00AEEF] rounded-t-lg relative group"
              >
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {data.confirmed[index]} confirmées
                </div>
              </motion.div>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${pendingHeight}%` }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.1 }}
                className="w-full bg-gradient-to-t from-yellow-400 to-yellow-500 rounded-t-lg relative group"
              >
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {data.pending[index]} en attente
                </div>
              </motion.div>
            </div>
            <span className="text-xs text-gray-600 font-medium mt-2">{label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default Chart;
