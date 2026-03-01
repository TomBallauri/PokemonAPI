import React from 'react';
import { useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { SearchBar } from './SearchBar';
import { LanguageSelector } from './LanguageSelector';
import '../styles/header.css';

export const Header: React.FC = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <header className="App-header">
      <Logo />
      {isHomePage && <SearchBar />}
      <LanguageSelector />
    </header>
  );
};
