import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface HomePageProps {
  onEnter: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onEnter }) => {
    const { language } = useLanguage();
    
    const content = {
        en: {
            welcome: "Welcome to",
            title: "Karnataka's Biotechnology Hub",
            subtitle: "Discover the groundbreaking innovations shaping the future of science in the state.",
            description: "Navigate an interactive map to explore pioneering projects, learn about the brilliant teams behind them, and engage with our AI assistant for in-depth information. Your journey into the heart of Karnataka's biotech revolution starts here.",
            button: "Explore the Map"
        },
        kn: {
            welcome: "ಗೆ ಸುಸ್ವಾಗತ",
            title: "ಕರ್ನಾಟಕದ ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ ಕೇಂದ್ರ",
            subtitle: "ರಾಜ್ಯದಲ್ಲಿ ವಿಜ್ಞಾನದ ಭವಿಷ್ಯವನ್ನು ರೂಪಿಸುತ್ತಿರುವ ಅದ್ಭುತ ಆವಿಷ್ಕಾರಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
            description: "ಪ್ರವರ್ತಕ ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಲು ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆಯನ್ನು ನ್ಯಾವಿಗೇಟ್ ಮಾಡಿ, ಅವುಗಳ ಹಿಂದಿನ ಅದ್ಭುತ ತಂಡಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ ಮತ್ತು ಆಳವಾದ ಮಾಹಿತಿಗಾಗಿ ನಮ್ಮ AI ಸಹಾಯಕನೊಂದಿಗೆ ತೊಡಗಿಸಿಕೊಳ್ಳಿ. ಕರ್ನಾಟಕದ ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ ಕ್ರಾಂತಿಯ ಹೃದಯಭಾಗಕ್ಕೆ ನಿಮ್ಮ ಪ್ರಯಾಣ ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",
            button: "ನಕ್ಷೆಯನ್ನು ಅನ್ವೇಷಿಸಿ"
        }
    }

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 md:p-8 text-white animate-fadeIn">
       <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
      <div className="text-center max-w-4xl bg-black bg-opacity-50 p-8 rounded-2xl backdrop-blur-sm border border-yellow-300/20 shadow-2xl">
        <h2 className="text-2xl md:text-4xl font-semibold text-red-300 drop-shadow-md mb-2">
          {content[language].welcome}
        </h2>
        <h1 className="text-4xl md:text-6xl font-bold text-yellow-300 drop-shadow-lg mb-6">
          {content[language].title}
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8">
            {content[language].subtitle}
        </p>
        <p className="text-base md:text-lg text-gray-300 mb-12">
            {content[language].description}
        </p>

        <button
          onClick={onEnter}
          className="bg-gradient-to-br from-yellow-400 to-red-500 text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl transform hover:scale-110 transition-transform duration-300"
        >
          {content[language].button}
        </button>
      </div>
    </div>
  );
};

export default HomePage;
