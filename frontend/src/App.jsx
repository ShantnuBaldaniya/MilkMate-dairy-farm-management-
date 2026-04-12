import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Login from './pages/Auth/Login';
import DashboardHome from './pages/DashboardHome';
import AnimalsHub from './pages/Animals/AnimalsHub';
import CustomersHub from './pages/Customers/CustomersHub';
import MilkDistribution from './pages/Milk/MilkDistribution';
import ProductsHub from './pages/Products/ProductsHub';
import FinanceHub from './pages/Finance/FinanceHub';
import ExpenseManager from './pages/Finance/ExpenseManager';

// Simple placeholder page for other routes
const Placeholder = ({ title }) => (
  <div className="glass-card" style={{ padding: '32px' }}>
    <h2>{title}</h2>
    <p>This module is under construction.</p>
  </div>
);

function App() {
  // Placeholder auth check
  const isAuthenticated = true; // Set to true to view Dashboard without logging in during dev

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
          <Route index element={<DashboardHome />} />
          <Route path="animals" element={<AnimalsHub />} />
          <Route path="customers" element={<CustomersHub />} />
          <Route path="milk-distribution" element={<MilkDistribution />} />
          <Route path="products" element={<ProductsHub />} />
          <Route path="finance" element={<FinanceHub />} />
          <Route path="expenses" element={<ExpenseManager />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
