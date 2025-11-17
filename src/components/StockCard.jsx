import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StockCard = ({ stock, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const isPositive = stock.change > 0;

  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-4 cursor-pointer transition-all duration-200"
      whileHover={{ 
        scale: 1.02, 
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)" 
      }}
      whileTap={{ scale: 0.98 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(stock)}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-black">{stock.symbol}</h3>
          <p className="text-sm text-gray-600 truncate">{stock.name}</p>
        </div>
        <motion.div
          animate={{ rotate: isHovered ? 5 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {isPositive ? (
            <TrendingUp className="w-5 h-5 text-green-600" />
          ) : (
            <TrendingDown className="w-5 h-5 text-red-600" />
          )}
        </motion.div>
      </div>

      <div className="space-y-2">
        <div className="text-2xl font-bold text-black">
          ₹{stock.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </div>
        
        <div className="flex items-center gap-2">
          <span className={`text-sm font-semibold ${
            isPositive ? 'text-green-600' : 'text-red-600'
          }`}>
            {isPositive ? '+' : ''}₹{stock.change.toFixed(2)}
          </span>
          <span className={`text-sm font-semibold ${
            isPositive ? 'text-green-600' : 'text-red-600'
          }`}>
            ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
          </span>
        </div>
      </div>

      <motion.div
        className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0.3 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className={`h-full rounded-full ${
            isPositive ? 'bg-green-500' : 'bg-red-500'
          }`}
          initial={{ width: 0 }}
          animate={{ width: isHovered ? '100%' : '60%' }}
          transition={{ duration: 0.3, delay: 0.1 }}
        />
      </motion.div>
    </motion.div>
  );
};

export default StockCard;
