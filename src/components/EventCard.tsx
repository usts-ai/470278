import React from 'react';
import { motion } from 'framer-motion';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  invitations: number;
  confirmed: number;
  image: string;
}

interface EventCardProps {
  event: Event;
  delay?: number;
}

const EventCard: React.FC<EventCardProps> = ({ event, delay = 0 }) => {
  const confirmedPercentage = Math.round((event.confirmed / event.invitations) * 100);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer group"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-bold text-lg mb-1 line-clamp-2">
            {event.title}
          </h3>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <span className="text-xl">📅</span>
            <span className="text-sm">{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <span className="text-xl">🕐</span>
            <span className="text-sm">{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <span className="text-xl">📍</span>
            <span className="text-sm line-clamp-1">{event.location}</span>
          </div>
        </div>

        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Confirmations</span>
            <span className="text-sm font-bold text-[#002D62]">
              {event.confirmed} / {event.invitations}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${confirmedPercentage}%` }}
              transition={{ duration: 1, delay: delay + 0.3 }}
              className="bg-gradient-to-r from-[#00AEEF] to-[#002D62] h-2 rounded-full"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">{confirmedPercentage}% de réponses</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-4 py-2 bg-[#002D62] text-white rounded-lg font-medium hover:bg-[#001f42] transition-colors"
        >
          Voir les détails
        </motion.button>
      </div>
    </motion.div>
  );
};

export default EventCard;
