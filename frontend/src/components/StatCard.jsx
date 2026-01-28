import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ icon: Icon, title, value, change, color = 'blue' }) => {
  const colorClasses = {
    blue: 'from-primary-500 to-primary-600',
    purple: 'from-secondary-500 to-secondary-600',
    green: 'from-success to-emerald-600',
    orange: 'from-warning to-orange-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)' }}
      transition={{ duration: 0.3 }}
      className={`bg-gradient-to-br ${colorClasses[color]} rounded-xl p-6 text-white shadow-lg cursor-pointer`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white text-opacity-80 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold">{value}</h3>
          {change && (
            <p className={`text-sm mt-2 ${change > 0 ? 'text-green-200' : 'text-red-200'}`}>
              {change > 0 ? '↑' : '↓'} {Math.abs(change)}% from last month
            </p>
          )}
        </div>
        <div className="bg-white bg-opacity-20 p-4 rounded-lg">
          <Icon size={32} />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
