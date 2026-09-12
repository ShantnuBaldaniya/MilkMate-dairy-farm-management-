import { AnimatePresence, motion } from 'framer-motion';
import { Route, Routes, useLocation, Navigate } from 'react-router-dom';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { AnimalsPage } from './pages/animals/AnimalsPage';
import { CalvesPage } from './pages/calves/CalvesPage';
import { BreedingPage } from './pages/breeding/BreedingPage';
import { VaccinationsPage } from './pages/vaccinations/VaccinationsPage';
import { MilkPage } from './pages/milk/MilkPage';
import { ExpensesPage } from './pages/expenses/ExpensesPage';
import { CustomersPage } from './pages/customers/CustomersPage';
import { MilkPricesPage } from './pages/milk-prices/MilkPricesPage';
import { CustomerMilkSalesPage } from './pages/customer-milk/CustomerMilkSalesPage';
import { ProductsPage } from './pages/products/ProductsPage';
import { ProductSalesPage } from './pages/product-sales/ProductSalesPage';
import { ReportsPage } from './pages/reports/ReportsPage';
import { SettingsPage } from './pages/settings/SettingsPage';
import { NotFoundPage } from './pages/not-found/NotFoundPage';
import { ProtectedLayout } from './components/layout/ProtectedLayout';
import { AuthLayout } from './components/layout/AuthLayout';
import { queryClient } from './api/api';
import { QueryClientProvider } from '@tanstack/react-query';

function App() {
  const location = useLocation();
  const token = localStorage.getItem('milkmate_token');

  return (
    <QueryClientProvider client={queryClient}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/auth" element={<AuthLayout />}>
            <Route index element={<Navigate to="login" replace />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
          </Route>
          <Route path="/" element={token ? <ProtectedLayout /> : <Navigate to="/auth/login" replace />}> 
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="animals" element={<AnimalsPage />} />
            <Route path="calves" element={<CalvesPage />} />
            <Route path="breeding" element={<BreedingPage />} />
            <Route path="vaccinations" element={<VaccinationsPage />} />
            <Route path="milk" element={<MilkPage />} />
            <Route path="expenses" element={<ExpensesPage />} />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="milk-prices" element={<MilkPricesPage />} />
            <Route path="customer-milk" element={<CustomerMilkSalesPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="product-sales" element={<ProductSalesPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>
    </QueryClientProvider>
  );
}

export default App;
