import React from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Briefcase, GraduationCap, DollarSign, Target, Calendar, AlertCircle } from 'lucide-react';
import { userProfile, financialGoals } from '../data/user';

const Profile = () => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateProgress = (current, target) => {
    return (current / target * 100).toFixed(1);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* User Profile Section */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-md p-6"
      >
        <h2 className="text-2xl font-bold text-[#074C3C] mb-6">User Profile</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#074C3C] mb-4">Personal Information</h3>
            
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-[#074C3C]" />
              <div>
                <p className="text-base font-semibold text-black">{userProfile.name}</p>
                <p className="text-sm text-gray-600">Age: {userProfile.age}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#074C3C]" />
              <div>
                <p className="text-base font-semibold text-black">Location</p>
                <p className="text-sm text-gray-600">{userProfile.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Briefcase className="w-5 h-5 text-[#074C3C]" />
              <div>
                <p className="text-base font-semibold text-black">Occupation</p>
                <p className="text-sm text-gray-600">{userProfile.occupation}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-[#074C3C]" />
              <div>
                <p className="text-base font-semibold text-black">Education</p>
                <p className="text-sm text-gray-600">{userProfile.education}</p>
              </div>
            </div>
          </div>

          {/* Financial Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#074C3C] mb-4">Financial Profile</h3>
            
            <div className="flex items-center gap-3">
              <DollarSign className="w-5 h-5 text-[#074C3C]" />
              <div>
                <p className="text-base font-semibold text-black">Annual Income</p>
                <p className="text-sm text-gray-600">{userProfile.income}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-[#074C3C]" />
              <div>
                <p className="text-base font-semibold text-black">Risk Appetite</p>
                <p className="text-sm text-gray-600">{userProfile.riskAppetite}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-[#074C3C]" />
              <div>
                <p className="text-base font-semibold text-black">Monthly Investment</p>
                <p className="text-sm text-gray-600">{userProfile.monthlyInvestment}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Financial Goals Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-md p-6"
      >
        <h3 className="text-lg font-semibold text-[#074C3C] mb-6">Financial Goals</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {financialGoals.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-base font-semibold text-black">{goal.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(goal.priority)}`}>
                  {goal.priority}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 mb-4">{goal.description}</p>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Progress</span>
                  <span className="text-sm font-semibold text-[#074C3C]">
                    {calculateProgress(goal.currentAmount, goal.targetAmount)}%
                  </span>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${calculateProgress(goal.currentAmount, goal.targetAmount)}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                    className="bg-[#074C3C] h-2 rounded-full"
                  />
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Current: ₹{goal.currentAmount.toLocaleString('en-IN')}
                  </span>
                  <span className="text-gray-600">
                    Target: ₹{goal.targetAmount.toLocaleString('en-IN')}
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#074C3C]" />
                  <span className="text-sm text-gray-600">Timeframe: {goal.timeframe}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Profile;
