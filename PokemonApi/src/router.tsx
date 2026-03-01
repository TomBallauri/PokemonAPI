import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import PokemonDetailPage from './pages/PokemonDetailPage';
import { HomePage } from './pages/HomePage';

export const AppRouter: React.FC = () => (
  <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/pokemon/:id" element={<PokemonDetailPage />} />
    </Routes>
  </BrowserRouter>
);
