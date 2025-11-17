import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import StockCard from '../components/StockCard';
import StockHistoryChart from '../components/StockHistoryChart';
import { stocks, marketOverview } from '../data/stocks';

const Home = () => {
  const [selectedStock, setSelectedStock] = useState(null);

  const handleStockClick = (stock) => {
    setSelectedStock(stock);
  };

  const handleCloseChart = () => {
    setSelectedStock(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Market Overview Section */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-md p-6"
      >
        <h2 className="text-2xl font-bold text-[#074C3C] mb-4">Market Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-6 h-6 text-green-600 mr-2" />
              <span className="text-2xl font-bold text-green-600">{marketOverview.risingStocks}</span>
            </div>
            <p className="text-base text-gray-600">Rising Stocks</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingDown className="w-6 h-6 text-red-600 mr-2" />
              <span className="text-2xl font-bold text-red-600">{marketOverview.fallingStocks}</span>
            </div>
            <p className="text-base text-gray-600">Falling Stocks</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#074C3C] mb-2">{marketOverview.totalStocks}</div>
            <p className="text-base text-gray-600">Total Tracked</p>
          </div>
        </div>
        <div className="mt-4 text-center">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 font-semibold">
            Market Trend: {marketOverview.marketTrend}
          </span>
        </div>
      </motion.div>

      {/* Stocks Grid */}
      <div>
        <motion.h2
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold text-black mb-6"
        >
          Stock Portfolio
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {stocks.map((stock, index) => (
            <motion.div
              key={stock.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <StockCard stock={stock} onClick={handleStockClick} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Stock History Chart Modal */}
      <AnimatePresence>
        {selectedStock && (
          <StockHistoryChart
            stock={selectedStock}
            onClose={handleCloseChart}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Home;
