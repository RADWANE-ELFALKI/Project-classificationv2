#!/bin/bash

# Loan Classification System - Setup Script for Windows (PowerShell)

echo "======================================"
echo "Loan Classification System Setup"
echo "======================================"

# 1. Install Python dependencies
echo ""
echo "Step 1: Installing Python dependencies..."
pip install -r requirements.txt

# 2. Create necessary directories
echo ""
echo "Step 2: Creating directories..."
if not exist "Backend\utils" mkdir Backend\utils

# 3. Install Node dependencies for React
echo ""
echo "Step 3: Installing React dependencies..."
cd frontend
npm install

echo ""
echo "======================================"
echo "Setup Complete!"
echo "======================================"
echo ""
echo "Next steps:"
echo "1. Open Terminal 1 and run:"
echo "   python server.py"
echo ""
echo "2. Open Terminal 2 and run:"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "3. Open browser to http://localhost:3000"
echo ""
