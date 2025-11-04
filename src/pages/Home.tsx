import React from 'react';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  const features = [
    {
      icon: '???',
      title: 'S?curit? Premium',
      description: 'Accompagnement civil certifi? pour tous vos d?placements'
    },
    {
      icon: '??',
      title: 'Suivi en Temps R?el',
      description: 'G?olocalisation pr?cise et partage de position instantan?'
    },
    {
      icon: '??',
      title: 'Messagerie Int?gr?e',
      description: 'Communication directe avec votre accompagnateur'
    },
    {
      icon: '?',
      title: 'R?servation Rapide',
      description: 'Trouvez un accompagnateur en quelques secondes'
    }
  ];

  const accompanateurs = [
    {
      name: 'Sophie Martin',
      rating: 4.9,
      trips: 342,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400'
    },
    {
      name: 'Alexandre Dubois',
      rating: 4.8,
      trips: 289,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
    },
    {
      name: 'Marie Lefebvre',
      rating: 5.0,
      trips: 412,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden">
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-yellow-500/20"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div 
            className="text-2xl md:text-3xl font-bold"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-white">H?mme</span>
            <span className="text-yellow-500">R</span>
          </motion.div>
          
          <nav className="hidden md:flex space-x-8">
            {['Accueil', 'Services', 'Accompagnateurs', 'Contact'].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                className="text-gray-300 hover:text-yellow-500 transition-colors duration-300"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>

          <motion.button
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-4 md:px-6 py-2 rounded-full font-semibold text-sm md:text-base"
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(234, 179, 8, 0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            T?l?charger
          </motion.button>
        </div>
      </motion.header>

      <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 relative">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.5, 0.3, 0.5]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1 
              className="text-4xl md:text-7xl font-bold mb-4 md:mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Voyagez en toute
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600">
                Tranquillit?
              </span>
            </motion.h1>
            
            <motion.p
              className="text-lg md:text-2xl text-gray-400 mb-8 md:mb-10 px-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Un accompagnement civil premium pour tous vos d?placements
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4"
            >
              <motion.button
                className="w-full sm:w-auto bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-semibold flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(234, 179, 8, 0.6)' }}
                whileTap={{ scale: 0.95 }}
              >
                <span>R?server maintenant</span>
                <span>?</span>
              </motion.button>
              
              <motion.button
                className="w-full sm:w-auto border-2 border-yellow-500 text-yellow-500 px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-semibold"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(234, 179, 8, 0.1)' }}
                whileTap={{ scale: 0.95 }}
              >
                En savoir plus
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 md:mt-20 max-w-sm mx-auto"
          >
            <div className="relative">
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-3xl blur-xl"
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <div className="relative bg-gradient-to-b from-gray-900 to-black border-4 border-gray-800 rounded-[3rem] p-3 md:p-4 shadow-2xl">
                <div className="bg-black rounded-[2.5rem] overflow-hidden">
                  <div className="bg-gradient-to-br from-gray-900 to-black p-4 md:p-6">
                    <div className="flex justify-between items-center mb-4 md:mb-6">
                      <div className="text-xs md:text-sm text-gray-400">15:42</div>
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 md:w-4 md:h-4 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 md:w-4 md:h-4 bg-green-500 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-4 md:p-6 mb-4 border border-yellow-500/20">
                      <div className="text-xs md:text-sm text-gray-400 mb-2">Votre trajet</div>
                      <div className="space-y-2 md:space-y-3">
                        <div className="flex items-center space-x-2 md:space-x-3">
                          <div className="w-2 h-2 md:w-3 md:h-3 bg-yellow-500 rounded-full flex-shrink-0"></div>
                          <div className="text-white text-sm md:text-base">Gare du Nord</div>
                        </div>
                        <div className="ml-1 md:ml-1.5 border-l-2 border-dashed border-gray-600 h-6 md:h-8"></div>
                        <div className="flex items-center space-x-2 md:space-x-3">
                          <div className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full flex-shrink-0"></div>
                          <div className="text-white text-sm md:text-base">Champs-?lys?es</div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 md:gap-3">
                      <div className="bg-gray-800/50 rounded-xl p-2 md:p-3 border border-gray-700">
                        <div className="text-xs text-gray-400">Distance</div>
                        <div className="text-base md:text-lg font-bold text-yellow-500">5.2 km</div>
                      </div>
                      <div className="bg-gray-800/50 rounded-xl p-2 md:p-3 border border-gray-700">
                        <div className="text-xs text-gray-400">Dur?e</div>
                        <div className="text-base md:text-lg font-bold text-yellow-500">15 min</div>
                      </div>
                    </div>

                    <motion.button
                      className="w-full mt-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black py-3 md:py-4 rounded-xl font-bold text-sm md:text-base"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Confirmer la r?servation
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4 relative">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16"
          >
            Pourquoi choisir{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              H?mmeR
            </span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-gray-900 to-black border border-yellow-500/20 rounded-2xl p-6 hover:border-yellow-500/40 transition-all duration-300 cursor-pointer"
              >
                <motion.div
                  className="text-4xl md:text-5xl mb-4"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-lg md:text-xl font-bold mb-2 text-yellow-500">{feature.title}</h3>
                <p className="text-sm md:text-base text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4 bg-gradient-to-b from-transparent to-black/50">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-center mb-4"
          >
            Nos accompagnateurs
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600"> premium</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-gray-400 mb-12 md:mb-16 text-base md:text-lg"
          >
            Des professionnels certifi?s pour votre s?curit?
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {accompanateurs.map((person, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-gray-900 to-black border border-yellow-500/20 rounded-2xl overflow-hidden cursor-pointer group"
              >
                <div className="relative overflow-hidden h-56 md:h-64">
                  <motion.img
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                </div>
                
                <div className="p-4 md:p-6">
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{person.name}</h3>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-yellow-500 text-lg md:text-xl">?</span>
                      <span className="text-yellow-500 font-bold">{person.rating}</span>
                    </div>
                    <div className="text-gray-400 text-sm md:text-base">
                      {person.trips} trajets
                    </div>
                  </div>
                  <motion.button
                    className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black py-2 md:py-3 rounded-xl font-semibold text-sm md:text-base"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Voir le profil
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="bg-gradient-to-r from-yellow-500/10 via-yellow-600/10 to-yellow-500/10 border border-yellow-500/30 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
              {[
                { number: '50K+', label: 'Utilisateurs actifs' },
                { number: '100K+', label: 'Trajets effectu?s' },
                { number: '4.9', label: 'Note moyenne' },
                { number: '24/7', label: 'Support disponible' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.div
                    className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-2"
                    whileHover={{ scale: 1.1 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-400 text-sm md:text-lg">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6">
              Pr?t ? voyager en toute{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                s?r?nit? ?
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400 mb-8 md:mb-10 px-4">
              T?l?chargez l&apos;application H?mmeR d?s maintenant
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
              <motion.button
                className="w-full sm:w-auto bg-black border-2 border-white text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl text-base md:text-lg font-semibold flex items-center justify-center space-x-3"
                whileHover={{ scale: 1.05, borderColor: '#eab308' }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl">??</span>
                <div className="text-left">
                  <div className="text-xs">T?l?charger sur</div>
                  <div className="font-bold">App Store</div>
                </div>
              </motion.button>
              
              <motion.button
                className="w-full sm:w-auto bg-black border-2 border-white text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl text-base md:text-lg font-semibold flex items-center justify-center space-x-3"
                whileHover={{ scale: 1.05, borderColor: '#eab308' }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl">??</span>
                <div className="text-left">
                  <div className="text-xs">Disponible sur</div>
                  <div className="font-bold">Google Play</div>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-12 px-4 border-t border-yellow-500/20">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <div className="text-2xl md:text-3xl font-bold mb-4">
                <span className="text-white">H?mme</span>
                <span className="text-yellow-500">R</span>
              </div>
              <p className="text-sm md:text-base text-gray-400">
                Votre accompagnement civil de confiance
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-yellow-500 text-sm md:text-base">Entreprise</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                {['? propos', 'Carri?res', 'Presse', 'Blog'].map((item) => (
                  <motion.li
                    key={item}
                    whileHover={{ x: 5, color: '#eab308' }}
                    className="cursor-pointer"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-yellow-500 text-sm md:text-base">Support</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                {['Centre d\'aide', 'S?curit?', 'Contact', 'FAQ'].map((item) => (
                  <motion.li
                    key={item}
                    whileHover={{ x: 5, color: '#eab308' }}
                    className="cursor-pointer"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-yellow-500 text-sm md:text-base">Suivez-nous</h4>
              <div className="flex space-x-3 md:space-x-4">
                {['??', '??', '??', '??'].map((emoji, index) => (
                  <motion.div
                    key={index}
                    className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center cursor-pointer border border-yellow-500/20"
                    whileHover={{ scale: 1.2, borderColor: '#eab308', rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <span className="text-lg md:text-xl">{emoji}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-yellow-500/20 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm md:text-base">
            <p className="mb-4 md:mb-0">? 2025 H?mmeR. Tous droits r?serv?s.</p>
            <div className="flex flex-wrap justify-center space-x-4 md:space-x-6">
              {['Confidentialit?', 'Conditions', 'Cookies'].map((item) => (
                <motion.a
                  key={item}
                  href="#"
                  className="hover:text-yellow-500 transition-colors"
                  whileHover={{ y: -2 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <motion.div
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
      >
        <motion.button
          className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black w-14 h-14 md:w-16 md:h-16 rounded-full shadow-2xl flex items-center justify-center text-xl md:text-2xl font-bold"
          whileHover={{ scale: 1.1, boxShadow: '0 0 40px rgba(234, 179, 8, 0.6)' }}
          whileTap={{ scale: 0.9 }}
          animate={{
            boxShadow: [
              '0 0 20px rgba(234, 179, 8, 0.3)',
              '0 0 40px rgba(234, 179, 8, 0.6)',
              '0 0 20px rgba(234, 179, 8, 0.3)'
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          ??
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Home;
