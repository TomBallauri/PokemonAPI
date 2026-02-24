import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Cards } from './components/Cards';
import PokemonDetailPage from './pages/PokemonDetailPage';

export const AppRouter: React.FC = () => (
  <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" element={<Cards />} />
      <Route path="/pokemon/:id" element={<PokemonDetailPage />} />
    </Routes>
  </BrowserRouter>
);
