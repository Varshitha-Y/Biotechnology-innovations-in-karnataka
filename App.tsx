import React, { useState, useEffect } from 'react';
import KarnatakaMap from './components/KarnatakaMap';
import InnovationCard from './components/InnovationCard';
import Chatbot from './components/Chatbot';
import { INNOVATIONS } from './constants';
import { useLanguage } from './contexts/LanguageContext';
import { translations } from './translations';
import LanguageToggle from './components/LanguageToggle';
import SplashScreen from './components/SplashScreen';
import HomePage from './components/HomePage';

const App: React.FC = () => {
  const { language } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'home' | 'map'>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleEnterMap = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setView('map');
    }, 500); // Match this with fade-out duration
  };

  const mainContainerClass = `relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-red-800 to-amber-700 font-sans transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`;
  
  return (
    <>
      {loading && <SplashScreen />}
      <div className={mainContainerClass}>
        <KarnatakaMap />
        <LanguageToggle />
        
        {view === 'home' && (
          <div className={`transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
            <HomePage onEnter={handleEnterMap} />
          </div>
        )}
        
        {view === 'map' && (
          <>
            <main className={`relative z-10 flex flex-col items-center justify-center p-4 md:p-8 text-white animate-fadeIn`}>
               <style>{`
                @keyframes fadeIn {
                  from { opacity: 0; }
                  to { opacity: 1; }
                }
                .animate-fadeIn {
                  animation: fadeIn 1s ease-out forwards;
                }
              `}</style>
              <div className="text-center mb-8 md:mb-12 bg-black bg-opacity-50 p-6 rounded-xl backdrop-blur-sm">
                <h1 className="text-4xl md:text-6xl font-bold text-yellow-300 drop-shadow-lg">
                  {translations[language].title}
                </h1>
                <h2 className="text-2xl md:text-4xl font-semibold text-red-300 drop-shadow-md">
                  {translations[language].subtitle}
                </h2>
              </div>

              <div className="w-full max-w-6xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {INNOVATIONS.map((innovation) => (
                    <InnovationCard key={innovation.id} innovation={innovation} />
                  ))}
                </div>
              </div>
            </main>
            <Chatbot />
          </>
        )}
      </div>
    </>
  );
};

export default App;
