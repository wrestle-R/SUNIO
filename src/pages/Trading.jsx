import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, AlertTriangle } from 'lucide-react';
import TradeTable from '../components/TradeTable';
import { trades, portfolioBalance } from '../data/trades';

const Trading = () => {
  const handleBuy = () => {
    console.log('Buy button clicked - functionality to be implemented');
  };

  const handleSell = () => {
    console.log('Sell button clicked - functionality to be implemented');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Portfolio Balance Section */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-md p-6"
      >
        <h2 className="text-2xl font-bold text-[#074C3C] mb-6">Trading Dashboard</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Wallet className="w-6 h-6 text-[#074C3C] mr-2" />
              <span className="text-2xl font-bold text-black">
                ₹{portfolioBalance.cash.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-base text-gray-600">Available Cash</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-6 h-6 text-green-600 mr-2" />
              <span className="text-2xl font-bold text-black">
                ₹{portfolioBalance.invested.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-base text-gray-600">Invested Amount</p>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-[#074C3C] mb-2">
              ₹{portfolioBalance.total.toLocaleString('en-IN')}
            </div>
            <p className="text-base text-gray-600">Total Portfolio Value</p>
          </div>
        </div>
      </motion.div>

      {/* Trading Notice */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
      >
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600" />
          <div>
            <h3 className="text-base font-semibold text-yellow-800">Demo Mode</h3>
            <p className="text-sm text-yellow-700">
              Trading functionality is currently in demo mode. All transactions shown are for demonstration purposes only.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Recent Trades */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-lg font-semibold text-black mb-4">Recent Trades</h3>
        <TradeTable trades={trades} onBuy={handleBuy} onSell={handleSell} />
      </motion.div>

      {/* Trading Actions */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-md p-6"
      >
        <h3 className="text-lg font-semibold text-[#074C3C] mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBuy}
            className="bg-green-600 text-white py-4 px-6 rounded-xl font-semibold hover:bg-green-700 transition-colors"
          >
            <div className="text-center">
              <TrendingUp className="w-6 h-6 mx-auto mb-2" />
              <div className="text-lg">Buy Stocks</div>
              <div className="text-sm opacity-90">Place buy orders</div>
            </div>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSell}
            className="bg-red-600 text-white py-4 px-6 rounded-xl font-semibold hover:bg-red-700 transition-colors"
          >
            <div className="text-center">
              <TrendingUp className="w-6 h-6 mx-auto mb-2 transform rotate-180" />
              <div className="text-lg">Sell Stocks</div>
              <div className="text-sm opacity-90">Place sell orders</div>
            </div>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Trading;
