import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Send, RotateCcw } from 'lucide-react';

function PredictionForm({ onPredict, loading }) {
  const [formData, setFormData] = useState({
    age: '',
    income: '',
    credit_score: '',
    gender: '',
    occupation: '',
    education_level: '',
    marital_status: '',
  });

  const [validationErrors, setValidationErrors] = useState({});

  // Data from CSV
  const genderOptions = ['Male', 'Female'];
  const maritalStatusOptions = ['Single', 'Married', 'Divorced', 'Widowed'];
  const occupationOptions = ['Engineer', 'Teacher', 'Student', 'Manager', 'Accountant', 'Nurse', 'Lawyer', 'Artist', 'IT', 'Doctor', 'Consultant', 'Analyst', 'Salesman', 'Marketing', 'Architect', 'Designer', 'Pharmacist', 'Researcher', 'Professor', 'Pilot', 'Banker', 'Receptionist', 'Writer', 'Chef', 'Veterinarian', 'Sales', 'HR', 'Electrician', 'Realtor', 'Photographer', 'Editor', 'Programmer', 'Dentist', 'Musician', 'Psychologist', 'Server', 'Software', 'Stylist'];
  const educationOptions = ["High School", "Associate's", "Bachelor's", "Master's", "Doctoral"];

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    let finalValue = value;

    // Restrict age input to numbers only, max 3 digits
    if (name === 'age') {
      finalValue = value.replace(/[^0-9]/g, '').slice(0, 3);
    }
    
    // Restrict income input to numbers only
    if (name === 'income') {
      finalValue = value.replace(/[^0-9]/g, '');
    }

    // Restrict credit_score input to numbers only, max 3 digits
    if (name === 'credit_score') {
      finalValue = value.replace(/[^0-9]/g, '').slice(0, 3);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: finalValue,
    }));
    // Clear error for this field when user starts typing
    setValidationErrors((prev) => {
      if (prev[name]) {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      }
      return prev;
    });
  }, []);

  const validateForm = () => {
    const errors = {};
    if (!formData.age) errors.age = 'Age is required';
    else if (isNaN(formData.age) || formData.age < 18 || formData.age > 100) 
      errors.age = 'Age must be between 18 and 100';
    
    if (!formData.income) errors.income = 'Income is required';
    else if (isNaN(formData.income) || formData.income < 0) 
      errors.income = 'Income must be a positive number';
    
    if (!formData.credit_score) errors.credit_score = 'Credit score is required';
    else if (isNaN(formData.credit_score) || formData.credit_score < 300 || formData.credit_score > 850)
      errors.credit_score = 'Credit score must be between 300 and 850';
    
    if (!formData.gender) errors.gender = 'Please select gender';
    if (!formData.occupation) errors.occupation = 'Occupation is required';
    if (!formData.education_level) errors.education_level = 'Please select education level';
    if (!formData.marital_status) errors.marital_status = 'Please select marital status';
    
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    onPredict(formData);
  };

  const handleReset = () => {
    setFormData({
      age: '',
      income: '',
      credit_score: '',
      gender: '',
      occupation: '',
      education_level: '',
      marital_status: '',
    });
    setValidationErrors({});
  };

  // Simple form field component. Accepts explicit `value` prop so it re-renders
  // when the parent `formData` changes. Avoid memo here because the previous
  // custom comparator closed over `formData` incorrectly and caused inputs
  // to lose focus when typing.
  function FormField({ label, name, type = 'text', options = null, error, min, max, placeholder, value }) {
    return (
      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          {label} <span className="text-red-500">*</span>
        </label>
        {options ? (
          <select
            name={name}
            value={value}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${
              error ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select {label.toLowerCase()}</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        ) : (
          <input
            type={type === 'number' ? 'text' : type}
            inputMode={type === 'number' ? 'numeric' : undefined}
            pattern={type === 'number' ? '[0-9]*' : undefined}
            name={name}
            value={value}
            onChange={handleChange}
            placeholder={placeholder || `Enter ${label.toLowerCase()}`}
            required
            style={{ cursor: 'text', fontSize: '16px' }}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${
              error ? 'border-red-500' : 'border-gray-300'
            }`}
          />
        )}
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full"
    >
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <div className="mb-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-2">
            Loan Application Form
          </h2>
          <p className="text-gray-600">Fill in your information for instant loan prediction in seconds using advanced machine learning algorithms</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Row 1: Age and Income */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField 
              label="Age" 
              name="age" 
              type="number" 
              min={18}
              max={100}
              placeholder="18 - 100"
              error={validationErrors.age}
              value={formData.age}
            />
            <FormField 
              label="Income ($)" 
              name="income" 
              type="number" 
              min={0}
              placeholder="Annual income"
              error={validationErrors.income}
              value={formData.income}
            />
          </div>

          {/* Row 2: Credit Score and Gender */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Credit Score */}
            <FormField 
              label="Credit Score" 
              name="credit_score" 
              type="number" 
              min={300}
              max={850}
              placeholder="300 - 850"
              error={validationErrors.credit_score}
              value={formData.credit_score}
            />

            {/* Right: Gender */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Gender <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-6">
                {genderOptions.map((option) => (
                  <div key={option} className="flex items-center">
                    <input
                      type="radio"
                      id={`gender-${option}`}
                      name="gender"
                      value={option}
                      checked={formData.gender === option}
                      onChange={handleChange}
                      className="w-4 h-4 text-primary-600 cursor-pointer"
                    />
                    <label htmlFor={`gender-${option}`} className="ml-2 text-gray-700 cursor-pointer">
                      {option}
                    </label>
                  </div>
                ))}
              </div>
              {validationErrors.gender && <p className="text-red-500 text-sm mt-2">{validationErrors.gender}</p>}
            </motion.div>
          </div>

          {/* Occupation Select */}
          {/* Education Level Select */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Occupation <span className="text-red-500">*</span>
              </label>
              <select
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${
                  validationErrors.occupation ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select Occupation</option>
                {occupationOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {validationErrors.occupation && <p className="text-red-500 text-sm mt-1">{validationErrors.occupation}</p>}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Education Level <span className="text-red-500">*</span>
              </label>
              <select
                name="education_level"
                value={formData.education_level}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${
                  validationErrors.education_level ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select Education Level</option>
                {educationOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {validationErrors.education_level && <p className="text-red-500 text-sm mt-1">{validationErrors.education_level}</p>}
            </motion.div>
          </div>

          {/* Marital Status Radio Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Marital Status <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {maritalStatusOptions.map((option) => (
                <div key={option} className="flex items-center">
                  <input
                    type="radio"
                    id={`marital-${option}`}
                    name="marital_status"
                    value={option}
                    checked={formData.marital_status === option}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary-600 cursor-pointer"
                  />
                  <label htmlFor={`marital-${option}`} className="ml-2 text-gray-700 cursor-pointer">
                    {option}
                  </label>
                </div>
              ))}
            </div>
            {validationErrors.marital_status && <p className="text-red-500 text-sm mt-2">{validationErrors.marital_status}</p>}
          </motion.div>

          {/* Buttons */}
          <div className="flex gap-4 pt-6 border-t border-gray-200">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
            >
              <Send size={20} />
              <span>{loading ? 'Processing...' : 'Predict Loan Status'}</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="flex items-center justify-center space-x-2 px-6 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all disabled:opacity-50"
            >
              <RotateCcw size={20} />
              <span>Reset</span>
            </motion.button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}

export default PredictionForm;
