import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Clock } from 'lucide-react';

const ResultCard = ({ result, loading, error }) => {
  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-8 p-8 bg-white rounded-xl shadow-lg"
      >
        <div className="flex justify-center items-center space-x-2">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full"
          ></motion.div>
          <p className="text-gray-600 font-medium">Analyzing loan application...</p>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mt-8 p-6 bg-red-50 border-2 border-red-200 rounded-xl"
      >
        <div className="flex items-center space-x-3">
          <AlertCircle size={24} className="text-red-600" />
          <div>
            <h3 className="font-bold text-red-800">Error</h3>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      </motion.div>
    );
  }

  if (!result) return null;

  const isApproved = result.prediction === 'Approved' || result.prediction === 1;
  const confidence = (result.confidence * 100).toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-8"
    >
      <div className={`p-8 rounded-xl shadow-lg border-2 ${
        isApproved 
          ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-300' 
          : 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-300'
      }`}>
        <div className="flex items-start space-x-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            {isApproved ? (
              <CheckCircle size={40} className="text-green-600" />
            ) : (
              <Clock size={40} className="text-orange-600" />
            )}
          </motion.div>

          <div className="flex-1">
            <h2 className={`text-2xl font-bold mb-2 ${
              isApproved ? 'text-green-700' : 'text-orange-700'
            }`}>
              {isApproved ? 'Approved ✓' : 'Under Review'}
            </h2>

            {/* Confidence Bar */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Confidence Score</span>
                <span className="text-lg font-bold text-primary-600">{confidence}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${confidence}%` }}
                  transition={{ delay: 0.3, duration: 1, ease: 'easeOut' }}
                  className={`h-full rounded-full ${
                    isApproved
                      ? 'bg-gradient-to-r from-green-400 to-green-600'
                      : 'bg-gradient-to-r from-orange-400 to-orange-600'
                  }`}
                ></motion.div>
              </div>
            </div>

            {/* Message */}
            <p className={`text-sm ${
              isApproved ? 'text-green-700' : 'text-orange-700'
            }`}>
              {isApproved
                ? '✓ Your loan application has been approved!'
                : '⏳ Your application is under review. We will notify you soon.'}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultCard;
