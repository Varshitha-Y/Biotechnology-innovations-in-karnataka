import React, { useState, useRef, useEffect, useCallback } from 'react';
import { sendMessageToGemini, generateImage } from '../services/geminiService';
import { Message, MessagePart } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const initialMessage: Message = {
        id: `model-${Date.now()}`,
        role: 'model',
        parts: [{ type: 'text', content: translations[language].greeting }],
      };
      setMessages([initialMessage]);
    }
  }, [isOpen, language, messages.length]);

  const processAndDisplayResponse = useCallback(async (responseText: string) => {
    const parts: MessagePart[] = [];
    const regex = /\[IMAGE: (.*?)\]/g;

    const prompts: string[] = [];
    let match;
    while ((match = regex.exec(responseText)) !== null) {
      prompts.push(match[1]);
    }
    
    // Reset regex for second pass
    regex.lastIndex = 0;

    let generatedImages: (string | null)[] = [];
    if (prompts.length > 0) {
      const imagePromises = prompts.map(p => 
        generateImage(p).catch(err => {
          console.error(`Failed to generate image for prompt: "${p}"`, err);
          return null; // Return null on failure
        })
      );
      generatedImages = await Promise.all(imagePromises);
    }

    let lastIndex = 0;
    let imageIndex = 0;
    while ((match = regex.exec(responseText)) !== null) {
      const textBefore = responseText.substring(lastIndex, match.index).trim();
      if (textBefore) {
        parts.push({ type: 'text', content: textBefore });
      }

      const imageSrc = generatedImages[imageIndex];
      if (imageSrc) {
        parts.push({ type: 'image', src: imageSrc, alt: match[1] });
      } else {
        parts.push({ type: 'text', content: `[Image generation failed for: "${match[1]}"]` });
      }
      
      imageIndex++;
      lastIndex = regex.lastIndex;
    }

    const remainingText = responseText.substring(lastIndex).trim();
    if (remainingText) {
      parts.push({ type: 'text', content: remainingText });
    }

    // Handle case where response might only be text
    if (parts.length === 0 && responseText.trim()) {
      parts.push({ type: 'text', content: responseText.trim() });
    }

    const modelMessage: Message = {
      id: `model-${Date.now()}`,
      role: 'model',
      parts,
    };
    
    setMessages((prev) => [...prev, modelMessage]);
    setIsLoading(false);
  }, []);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSend = async () => {
    if (userInput.trim() === '' || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      parts: [{ type: 'text', content: userInput }],
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = userInput;
    setUserInput('');
    setIsLoading(true);

    const responseText = await sendMessageToGemini(currentInput);
    await processAndDisplayResponse(responseText);
  };
  
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };


  return (
    <>
      <style>{`
          @keyframes pulseChatIcon {
              0%, 100% {
                  transform: scale(1);
                  box-shadow: 0 0 0 0 rgba(253, 186, 116, 0.7);
              }
              70% {
                  transform: scale(1.05);
                  box-shadow: 0 0 0 15px rgba(253, 186, 116, 0);
              }
          }
          .animate-pulseChatIcon {
              animation: pulseChatIcon 2.5s infinite;
          }
      `}</style>
      <div className="fixed bottom-6 right-6 z-50 group">
        <div className="absolute right-full top-1/2 -translate-y-1/2 mr-4 w-max max-w-[200px] bg-gray-900/80 backdrop-blur-sm text-white text-center text-sm px-4 py-2 rounded-lg shadow-lg border border-yellow-300/30 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-300 pointer-events-none">
            {translations[language].chatbotTooltip}
            <div className="absolute h-4 w-2 left-full top-1/2 -translate-y-1/2">
                <svg viewBox="0 0 8 16" className="fill-current text-gray-900/80" >
                    <path d="M 0 0 L 8 8 L 0 16 Z" />
                </svg>
            </div>
        </div>
        <button
          onClick={toggleChat}
          className="bg-gradient-to-br from-yellow-400 to-red-500 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform duration-300 animate-pulseChatIcon"
          aria-label={translations[language].chatbotTooltip}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-1.5 0-2.25 1.06-4 1.06-1.75 0-2.5-1.06-4-1.06A4.91 4.91 0 0 0 2 9.78c0 4.22 3 12.22 6 12.22 1.25 0 2.5-1.06 4-1.06Z"/><path d="M12 6.82c1.5 0 2.75-1.06 4-1.06 3 0 6 8 6 12.22A4.91 4.91 0 0 1 17 22c-1.5 0-2.25-1.06-4-1.06-1.75 0-2.5 1.06-4 1.06A4.91 4.91 0 0 1 2 17.22c0-4.22 3-12.22 6-12.22 1.25 0 2.5 1.06 4 1.06Z"/></svg>
        </button>
      </div>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[90vw] max-w-md h-[70vh] max-h-[600px] bg-gray-900/80 backdrop-blur-xl border border-yellow-300/30 rounded-2xl shadow-2xl flex flex-col z-40">
          <div className="flex justify-between items-center p-4 border-b border-yellow-300/20">
            <h3 className="text-lg font-bold text-yellow-200">{translations[language].chatbotTitle}</h3>
            <button onClick={toggleChat} className="text-gray-300 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto">
            <div className="flex flex-col space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs md:max-w-sm rounded-lg px-4 py-2 ${message.role === 'user' ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-200'}`}>
                    {message.parts.map((part, index) => {
                      if (part.type === 'text') {
                        return <p key={index} className="whitespace-pre-wrap">{part.content}</p>;
                      }
                      if (part.type === 'image') {
                        return <img key={index} src={part.src} alt={part.alt} className="rounded-md my-2" />;
                      }
                      return null;
                    })}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                   <div className="max-w-xs md:max-w-sm rounded-lg px-4 py-2 bg-gray-700 text-gray-200">
                      <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 rounded-full bg-yellow-300 animate-pulse"></div>
                          <div className="w-2 h-2 rounded-full bg-yellow-300 animate-pulse" style={{animationDelay: '0.2s'}}></div>
                          <div className="w-2 h-2 rounded-full bg-yellow-300 animate-pulse" style={{animationDelay: '0.4s'}}></div>
                      </div>
                   </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          </div>

          <div className="p-4 border-t border-yellow-300/20 flex items-center">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={translations[language].chatbotPlaceholder}
              className="flex-1 bg-gray-800 text-white rounded-l-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="bg-yellow-500 text-gray-900 font-bold px-4 py-2 rounded-r-md hover:bg-yellow-400 disabled:bg-gray-600 transition-colors"
            >
              {translations[language].sendButton}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;