import React from 'react';
import pokemonLogo from '../assets/logo.svg';
import '../styles/header.css';

export const Header: React.FC = () => {
    const [language, setLanguage] = React.useState('fr');
    const [searchTerm, setSearchTerm] = React.useState('');

    return (
        <header className="App-header">
            <div>
                <a target="_blank" rel="noopener noreferrer">
                    <img src={pokemonLogo} className="Logo-pokemon" alt="Pokemon logo" />
                </a>
            </div>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="fr">fr</option>
                <option value="eng">eng</option>
                <option value="jp">jp</option>
            </select>
        <div className='SearchBar'>
            <search>
                <input 
                    type="text" 
                    placeholder="Search Pokemon..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </search>
        </div>
        </header>
    );
};
