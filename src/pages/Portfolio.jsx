import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import PortfolioChart from '../components/PortfolioChart';
import { portfolioData, holdings, portfolioSummary } from '../data/portfolio';

const Portfolio = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Portfolio Allocation Chart */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-md p-6"
      >
        <h2 className="text-2xl font-bold text-[#074C3C] mb-6">Portfolio Allocation</h2>
        <PortfolioChart data={portfolioData} />
      </motion.div>

      {/* Performance Summary */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-md p-6"
      >
        <h3 className="text-lg font-semibold text-[#074C3C] mb-4">Performance Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-black mb-2">
              ₹{portfolioSummary.totalInvested.toLocaleString('en-IN')}
            </div>
            <p className="text-base text-gray-600">Total Invested</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-black mb-2">
              ₹{portfolioSummary.currentValue.toLocaleString('en-IN')}
            </div>
            <p className="text-base text-gray-600">Current Value</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-6 h-6 text-green-600 mr-2" />
              <span className="text-2xl font-bold text-green-600">
                ₹{portfolioSummary.totalGain.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-base text-gray-600">Total Gain</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">
              +{portfolioSummary.totalGainPercent.toFixed(2)}%
            </div>
            <p className="text-base text-gray-600">Return %</p>
          </div>
        </div>
      </motion.div>

      {/* Holdings Table */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl shadow-md overflow-hidden"
      >
        <div className="p-6">
          <h3 className="text-lg font-semibold text-[#074C3C] mb-4">Holdings Details</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Investment
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Weight %
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Returns %
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {holdings.map((holding, index) => (
                <motion.tr
                  key={holding.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-base font-semibold text-black">{holding.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                      holding.type === 'Stock' 
                        ? 'bg-blue-100 text-blue-800'
                        : holding.type === 'Mutual Fund'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {holding.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base text-gray-900">
                    {holding.weight}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-black">
                    ₹{holding.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {holding.returns > 0 ? (
                        <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                      )}
                      <span className={`text-base font-semibold ${
                        holding.returns > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {holding.returns > 0 ? '+' : ''}{holding.returns.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Portfolio;
