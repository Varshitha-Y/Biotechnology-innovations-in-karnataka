import React from 'react';
import { INNOVATIONS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const BiotechIcon: React.FC<{ icon: React.ReactNode; animation: string; position: string }> = ({ icon, animation, position }) => (
  <div className={`absolute text-white/20 text-4xl md:text-6xl animate-float ${animation} ${position}`}>
    {icon}
  </div>
);

const Icons = {
  Dna: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14.5A8.5 8.5 0 0 1 12.5 6a8.5 8.5 0 0 1 8.5 8.5M4 9.5A8.5 8.5 0 0 0 12.5 18a8.5 8.5 0 0 0 8.5-8.5" />
    </svg>
  ),
  Microscope: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 18h8" /><path d="M3 18h1" /><path d="M14 3h2" /><path d="M12 3v2" /><path d="M12 8a2 2 0 0 0-2 2v2" /><path d="M14 8a2 2 0 0 1 2 2v2" /><path d="m14 13-2 3" /><path d="m10 13 2 3" /><path d="M6 3v4" /><path d="M3 7h6" /><path d="M3 21h18" />
    </svg>
  ),
  TestTube: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5h0c-1.4 0-2.5-1.1-2.5-2.5V2" /><path d="M8.5 2h7" /><path d="M14.5 16h-5" />
    </svg>
  ),
  Flask: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6" /><path d="M12 3v7l-4 8h10l-4-8V3Z" /><path d="M8 21h8" />
    </svg>
  )
};

const KarnatakaMap: React.FC = () => {
  const { language } = useLanguage();

  return (
    <>
      <style>{`
        @keyframes danceAndDrop {
          0% {
            transform: translateY(-10vh) translateX(-5vw) rotate(-10deg);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          25% {
            transform: translateY(25vh) translateX(5vw) rotate(10deg);
          }
          50% {
            transform: translateY(50vh) translateX(-5vw) rotate(-10deg);
          }
          75% {
            transform: translateY(75vh) translateX(5vw) rotate(10deg);
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(110vh) translateX(0) rotate(0);
            opacity: 0;
          }
        }
        .animate-float {
          animation-name: danceAndDrop;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        .animation-1 { animation-duration: 25s; animation-delay: 0s; }
        .animation-2 { animation-duration: 30s; animation-delay: -5s; }
        .animation-3 { animation-duration: 20s; animation-delay: -10s; }
        .animation-4 { animation-duration: 35s; animation-delay: -15s; }
        .animation-5 { animation-duration: 22s; animation-delay: -3s; }
        .animation-6 { animation-duration: 28s; animation-delay: -8s; }
        .animation-7 { animation-duration: 32s; animation-delay: -12s; }
        .animation-8 { animation-duration: 26s; animation-delay: -18s; }

        @keyframes pulseDot {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(253, 224, 71, 0.7);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 10px rgba(253, 224, 71, 0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(253, 224, 71, 0);
          }
        }
        .animate-pulseDot {
          animation: pulseDot 2s infinite;
        }
        .tooltip {
          visibility: hidden;
          opacity: 0;
          transition: opacity 0.3s, visibility 0.3s;
          pointer-events: none;
        }
        .group:hover .tooltip {
          visibility: visible;
          opacity: 1;
        }
      `}</style>
      <div className="absolute inset-0 z-0">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Vidhana_Soudha.jpg/1280px-Vidhana_Soudha.jpg"
          alt="Vidhana Soudha, the legislative building of Karnataka, as a subtle background."
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />

        <div className="absolute inset-0">
          <div className="relative h-full w-full">
            <BiotechIcon icon={<Icons.Dna/>} animation="animation-1" position="top-0 left-[10%]" />
            <BiotechIcon icon={<Icons.Microscope/>} animation="animation-2" position="top-0 left-[30%]" />
            <BiotechIcon icon={<Icons.TestTube/>} animation="animation-3" position="top-0 left-[50%]" />
            <BiotechIcon icon={<Icons.Flask/>} animation="animation-4" position="top-0 left-[70%]" />
            <BiotechIcon icon={<Icons.Dna/>} animation="animation-5" position="top-0 left-[90%]" />
            <BiotechIcon icon={<Icons.Microscope/>} animation="animation-6" position="top-0 left-[20%]" />
            <BiotechIcon icon={<Icons.TestTube/>} animation="animation-7" position="top-0 left-[60%]" />
            <BiotechIcon icon={<Icons.Flask/>} animation="animation-8" position="top-0 left-[80%]" />

            {INNOVATIONS.map((innovation) => (
              <div
                key={innovation.id}
                className="absolute group z-20"
                style={{
                  top: innovation.coordinates.top,
                  left: innovation.coordinates.left,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-yellow-300 border-2 border-white animate-pulseDot cursor-pointer"></div>
                <div
                  className="tooltip absolute bottom-full mb-2 w-max max-w-[150px] sm:max-w-xs bg-gray-900 bg-opacity-80 text-white text-xs sm:text-sm rounded py-1 px-3 text-center"
                  style={{ transform: 'translateX(-50%)', left: '50%' }}
                >
                  {innovation.name[language]}
                  <svg className="absolute text-gray-900 text-opacity-80 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve">
                      <polygon className="fill-current" points="0,0 127.5,127.5 255,0"/>
                  </svg>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </>
  );
};

export default KarnatakaMap;