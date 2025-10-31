import React, { useState } from 'react';
import { Innovation } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface InnovationCardProps {
  innovation: Innovation;
}

const InnovationCard: React.FC<InnovationCardProps> = ({ innovation }) => {
  const { language } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="bg-gray-800 bg-opacity-70 backdrop-blur-md p-6 rounded-lg shadow-lg border border-yellow-300/20 transform hover:scale-105 hover:border-yellow-300 transition-all duration-300 cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setIsExpanded(!isExpanded)}
      aria-expanded={isExpanded}
    >
      <h3 className="text-xl font-bold text-yellow-200 mb-2">{innovation.name[language]}</h3>
      <p className="text-sm text-red-200 mb-4">{innovation.team[language]}</p>
      
      <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
            <p className="text-gray-300 pt-4 border-t border-yellow-300/20">
              {innovation.details[language]}
            </p>
        </div>
      </div>
    </div>
  );
};

export default InnovationCard;