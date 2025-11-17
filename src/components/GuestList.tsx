import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const mockGuests = [
  {
    id: 1,
    name: 'Marie Dubois',
    email: 'marie.dubois@example.com',
    status: 'confirmed',
    event: 'Réception diplomatique - Ambassade de France',
    dietary: 'Végétarien',
    date: '2024-03-10'
  },
  {
    id: 2,
    name: 'Jean Martin',
    email: 'jean.martin@example.com',
    status: 'pending',
    event: 'Réception diplomatique - Ambassade de France',
    dietary: 'Aucune',
    date: '2024-03-09'
  },
  {
    id: 3,
    name: 'Sophie Laurent',
    email: 'sophie.laurent@example.com',
    status: 'confirmed',
    event: 'Cérémonie d\'ouverture - Sommet économique',
    dietary: 'Sans gluten',
    date: '2024-03-11'
  },
  {
    id: 4,
    name: 'Pierre Moreau',
    email: 'pierre.moreau@example.com',
    status: 'declined',
    event: 'Réception diplomatique - Ambassade de France',
    dietary: '-',
    date: '2024-03-08'
  },
  {
    id: 5,
    name: 'Claire Bernard',
    email: 'claire.bernard@example.com',
    status: 'confirmed',
    event: 'Dîner de gala - Fondation culturelle',
    dietary: 'Végétalien',
    date: '2024-03-12'
  },
  {
    id: 6,
    name: 'Antoine Rousseau',
    email: 'antoine.rousseau@example.com',
    status: 'pending',
    event: 'Cérémonie d\'ouverture - Sommet économique',
    dietary: '-',
    date: '2024-03-10'
  }
];

const GuestList: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'pending' | 'declined'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGuests = mockGuests.filter((guest) => {
    const matchesFilter = filter === 'all' || guest.status === filter;
    const matchesSearch =
      guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'declined':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmé';
      case 'pending':
        return 'En attente';
      case 'declined':
        return 'Décliné';
      default:
        return status;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#002D62] mb-4">Liste des invités</h2>
        
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <input
            type="text"
            placeholder="Rechercher un invité..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00AEEF]"
          />
          
          <div className="flex gap-2 flex-wrap">
            {(['all', 'confirmed', 'pending', 'declined'] as const).map((status) => (
              <motion.button
                key={status}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === status
                    ? 'bg-[#002D62] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status === 'all' && 'Tous'}
                {status === 'confirmed' && 'Confirmés'}
                {status === 'pending' && 'En attente'}
                {status === 'declined' && 'Déclinés'}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Nom</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Email</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Événement</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Statut</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Préférences</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date réponse</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filteredGuests.map((guest, index) => (
                <motion.tr
                  key={guest.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="border-b border-gray-100 hover:bg-blue-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#002D62] to-[#00AEEF] flex items-center justify-center text-white font-bold">
                        {guest.name.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-900">{guest.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600">{guest.email}</td>
                  <td className="py-4 px-4 text-sm text-gray-600 max-w-xs truncate">
                    {guest.event}
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        guest.status
                      )}`}
                    >
                      {getStatusLabel(guest.status)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600">{guest.dietary}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">
                    {new Date(guest.date).toLocaleDateString('fr-FR')}
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {filteredGuests.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">Aucun invité trouvé</p>
        </div>
      )}
    </div>
  );
};

export default GuestList;
