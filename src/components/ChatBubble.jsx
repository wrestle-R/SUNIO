import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ChatBubble = ({ message, index }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (message.type === 'ai') {
      setIsTyping(true);
      let currentIndex = 0;
      const text = message.message;
      
      const typeTimer = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          setIsTyping(false);
          clearInterval(typeTimer);
        }
      }, 30);

      return () => clearInterval(typeTimer);
    } else {
      setDisplayedText(message.message);
    }
  }, [message]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className={`flex mb-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
        message.type === 'user' 
          ? 'bg-[#074C3C] text-white ml-auto' 
          : 'bg-gray-100 text-black mr-auto'
      }`}>
        <p className="text-base leading-relaxed">
          {message.type === 'ai' ? displayedText : message.message}
          {isTyping && message.type === 'ai' && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
              className="inline-block w-2 h-5 bg-[#074C3C] ml-1"
            />
          )}
        </p>
        <p className={`text-xs mt-2 ${
          message.type === 'user' ? 'text-green-100' : 'text-gray-500'
        }`}>
          {message.timestamp}
        </p>
      </div>
    </motion.div>
  );
};

export default ChatBubble;
