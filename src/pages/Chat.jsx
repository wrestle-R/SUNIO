import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import ChatBubble from '../components/ChatBubble';
import { chatMessages } from '../data/chat';

const Chat = () => {
  const [messages, setMessages] = useState(chatMessages);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      // This is a placeholder for now since it's non-functional
      console.log('Message would be sent:', inputValue);
      setInputValue('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-[calc(100vh-8rem)]"
    >
      {/* Chat Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-md p-6 mb-6"
      >
        <h2 className="text-2xl font-bold text-[#074C3C]">AI Financial Advisor</h2>
        <p className="text-base text-gray-600 mt-2">
          Get personalized financial advice and insights from Sunio AI
        </p>
      </motion.div>

      {/* Chat Messages Container */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex-1 bg-white rounded-xl shadow-md p-6 overflow-hidden flex flex-col"
      >
        {/* Messages */}
        <div className="flex-1 overflow-y-auto mb-4 space-y-2">
          {messages.map((message, index) => (
            <ChatBubble key={message.id} message={message} index={index} />
          ))}
        </div>

        {/* Input Form */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <form onSubmit={handleSendMessage} className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message here..."
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#074C3C] focus:border-transparent"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#074C3C] text-white p-3 rounded-xl hover:bg-[#0a5d4a] transition-colors flex items-center justify-center"
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </form>
          <p className="text-xs text-gray-500 mt-2 text-center">
            Chat functionality is currently in development
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Chat;
