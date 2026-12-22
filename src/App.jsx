import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CafeProvider } from './context/CafeContext';
import ToastContainer from './components/ToastContainer';
import CustomerLayout from './components/CustomerLayout';

import HomePage from './pages/customer/HomePage';
import MenuPage from './pages/customer/MenuPage';
import GalleryPage from './pages/customer/GalleryPage';
import ReservePage from './pages/customer/ReservePage';
import AboutPage from './pages/customer/AboutPage';

export default function App() {
  return (
    <CafeProvider>
      <BrowserRouter>
        <Routes>
          {/* Customer Storefront */}
          <Route element={<CustomerLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/reserve" element={<ReservePage />} />
            <Route path="/about" element={<AboutPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </CafeProvider>
  );
}
