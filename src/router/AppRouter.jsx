import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../components/layout/AdminLayout';
import Dashboard from '../pages/Dashboard';
import Products from '../pages/Products';
import Orders from '../pages/Orders';
import Customers from '../pages/customers/Customers';
import AddCustomers from '../pages/customers/AddCustomers';
import EditCustomers from '../pages/customers/EditCustomers';
import CustomerDetails from '../pages/customers/CustomerDetails';
import Categories from '../pages/Categories';
import Settings from '../pages/Settings';
import Login from '../pages/Login';

const PrivateRoute = ({ children }) => {
  const adminUser = localStorage.getItem('adminUser');
  return adminUser ? children : <Navigate to="/login" replace />;
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route 
          path="/" 
          element={
            <PrivateRoute>
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="customers/add" element={<AddCustomers />} />
          <Route path="customers/edit/:id" element={<EditCustomers />} />
          <Route path="customers/view/:id" element={<CustomerDetails />} />
          <Route path="categories" element={<Categories />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
