import React from 'react';
import { Link } from 'react-router-dom';
import pokemonLogo from '../assets/logo.svg';

export const Logo: React.FC = () => {
  return (
    <div className="logo-container">
      <Link to="/" className="logo-button">
        <img src={pokemonLogo} className="Logo-pokemon" alt="Pokemon logo" />
      </Link>
    </div>
  );
};
