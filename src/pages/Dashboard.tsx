import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import EventCard from '../components/EventCard';
import Chart from '../components/Chart';
import GuestList from '../components/GuestList';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'events' | 'guests'>('overview');

  const stats = {
    totalInvitations: 247,
    confirmed: 189,
    pending: 42,
    declined: 16,
    responseRate: 76.5
  };

  const events = [
    {
      id: 1,
      title: 'Réception diplomatique - Ambassade de France',
      date: '2024-03-15',
      time: '18:00',
      location: 'Hôtel de l\'Ambassade, Paris',
      invitations: 120,
      confirmed: 95,
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'Cérémonie d\'ouverture - Sommet économique',
      date: '2024-03-20',
      time: '09:00',
      location: 'Palais des Congrès, Lyon',
      invitations: 85,
      confirmed: 68,
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Dîner de gala - Fondation culturelle',
      date: '2024-03-25',
      time: '19:30',
      location: 'Musée du Louvre, Paris',
      invitations: 42,
      confirmed: 26,
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80&auto=format&fit=crop'
    }
  ];

  const chartData = {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    confirmed: [12, 19, 15, 25, 22, 18, 14],
    pending: [5, 8, 6, 10, 7, 5, 4]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:py-12 pt-24 md:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-[#002D62] mb-2">
            Tableau de bord
          </h1>
          <p className="text-gray-600 text-lg">
            Gestion des invitations et événements diplomatiques
          </p>
        </motion.div>

        <div className="mb-8 flex flex-wrap gap-2">
          {(['overview', 'events', 'guests'] as const).map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-[#002D62] text-white shadow-lg'
                  : 'bg-white text-[#002D62] hover:bg-blue-50'
              }`}
            >
              {tab === 'overview' && 'Vue d\'ensemble'}
              {tab === 'events' && 'Événements'}
              {tab === 'guests' && 'Invités'}
            </motion.button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Invitations totales"
                value={stats.totalInvitations}
                icon="📧"
                color="bg-blue-500"
                delay={0.1}
              />
              <StatCard
                title="Confirmées"
                value={stats.confirmed}
                icon="✅"
                color="bg-green-500"
                delay={0.2}
              />
              <StatCard
                title="En attente"
                value={stats.pending}
                icon="⏳"
                color="bg-yellow-500"
                delay={0.3}
              />
              <StatCard
                title="Taux de réponse"
                value={`${stats.responseRate}%`}
                icon="📊"
                color="bg-purple-500"
                delay={0.4}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="bg-white rounded-2xl shadow-xl p-6"
              >
                <h2 className="text-2xl font-bold text-[#002D62] mb-4">
                  Réponses cette semaine
                </h2>
                <Chart data={chartData} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-white rounded-2xl shadow-xl p-6"
              >
                <h2 className="text-2xl font-bold text-[#002D62] mb-4">
                  Répartition des réponses
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-green-500"></div>
                      <span className="font-medium">Confirmées</span>
                    </div>
                    <span className="text-2xl font-bold text-[#002D62]">
                      {stats.confirmed}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(stats.confirmed / stats.totalInvitations) * 100}%` }}
                      transition={{ duration: 1, delay: 0.8 }}
                      className="bg-green-500 h-3 rounded-full"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                      <span className="font-medium">En attente</span>
                    </div>
                    <span className="text-2xl font-bold text-[#002D62]">
                      {stats.pending}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(stats.pending / stats.totalInvitations) * 100}%` }}
                      transition={{ duration: 1, delay: 1 }}
                      className="bg-yellow-500 h-3 rounded-full"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-red-500"></div>
                      <span className="font-medium">Déclinées</span>
                    </div>
                    <span className="text-2xl font-bold text-[#002D62]">
                      {stats.declined}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(stats.declined / stats.totalInvitations) * 100}%` }}
                      transition={{ duration: 1, delay: 1.2 }}
                      className="bg-red-500 h-3 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <h2 className="text-2xl font-bold text-[#002D62] mb-4">
                Événements à venir
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event, index) => (
                  <EventCard key={event.id} event={event} delay={index * 0.1} />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}

        {activeTab === 'events' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event, index) => (
                <EventCard key={event.id} event={event} delay={index * 0.1} />
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'guests' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <GuestList />
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
