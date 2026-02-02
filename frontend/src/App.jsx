import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import PredictionForm from './components/PredictionForm';
import ResultCard from './components/ResultCard';
import './index.css';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');

  const handlePredict = async (formData) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = {
        ...formData,
        age: Number(formData.age),
        income: Number(formData.income),
        credit_score: Number(formData.credit_score),
      };

      const response = await fetch('http://localhost:8080/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'An error occurred');
      }
    } catch (err) {
      setError('Failed to connect to the server. Make sure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Navbar */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentPage === 'home' && (
          <>
            {/* Hero Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full mb-4">
                <span className="text-sm font-semibold"> AI-Powered Loan Predictions</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-4">
                Instant Loan Classification
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
               
              </p>
            </motion.div>

            {/* Features Section */}
           

            {/* Main Form Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mb-12"
            >
              <PredictionForm onPredict={handlePredict} loading={loading} />
            </motion.div>

            {/* Result Section */}
            {(result || error || loading) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <ResultCard result={result} loading={loading} error={error} />
              </motion.div>
            )}

            {/* Info Section */}
            {!result && !loading && !error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-12 bg-white rounded-xl shadow-lg p-8 border border-gray-200"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-4">How It Works</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary-600">1</span>
                    </div>
                    <h4 className="font-semibold mb-2">Fill the Form</h4>
                    <p className="text-gray-600">Enter your personal and financial information</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-secondary-600">2</span>
                    </div>
                    <h4 className="font-semibold mb-2">AI Analysis</h4>
                    <p className="text-gray-600">Our ML models analyze your application</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-green-600">3</span>
                    </div>
                    <h4 className="font-semibold mb-2">Get Result</h4>
                    <p className="text-gray-600">Receive instant prediction with confidence score</p>
                  </div>
                </div>
              </motion.div>
            )}
          </>
        )}

        {currentPage === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Dashboard</h2>
            <p className="text-xl text-gray-600">Coming Soon... Analytics and insights will be available here.</p>
          </motion.div>
        )}

        {currentPage === 'settings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Settings</h2>
            <p className="text-xl text-gray-600">Manage your preferences and account settings here.</p>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2026 Loan Classification System. All rights reserved.</p>
          <p className="text-gray-400 text-sm mt-2">Powered by Machine Learning | Secure & Reliable</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
