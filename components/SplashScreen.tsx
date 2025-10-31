import React from 'react';

const SplashScreen: React.FC = () => {
  const title = "Biotechnology Innovations in Karnataka";

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-red-800 to-amber-700 flex flex-col items-center justify-center z-50">
      <div className="text-center p-4">
        <h1 className="text-4xl md:text-6xl font-bold text-yellow-300 drop-shadow-lg">
          {title.split("").map((char, index) => (
            <span
              key={index}
              className="inline-block opacity-0 animate-letterFadeIn"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>
        <div className="w-24 h-24 mt-8 mx-auto text-yellow-300 animate-pulseSlow">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 14.5A8.5 8.5 0 0 1 12.5 6a8.5 8.5 0 0 1 8.5 8.5M4 9.5A8.5 8.5 0 0 0 12.5 18a8.5 8.5 0 0 0 8.5-8.5" />
            </svg>
        </div>
      </div>
      <style>{`
        @keyframes letterFadeIn {
          to {
            opacity: 1;
          }
        }
        .animate-letterFadeIn {
          animation: letterFadeIn 0.5s forwards;
        }
        @keyframes pulseSlow {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.05);
          }
        }
        .animate-pulseSlow {
            animation: pulseSlow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;