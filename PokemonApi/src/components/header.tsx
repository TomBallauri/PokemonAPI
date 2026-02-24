import React from 'react';
import pokemonLogo from '../assets/logo.svg';
import { useLocale } from '../context/LocaleContext';
import '../styles/header.css';


export const Header: React.FC = () => {
    const [searchTerm, setSearchTerm] = React.useState('');
    const {language , setLanguage } = useLocale()
    
    return (
        <header className="App-header">
            <div className="logo-container">
                <button 
                    onClick={() => location.href = '/'}
                    className="logo-button"
                >
                    <img src={pokemonLogo} className="Logo-pokemon" alt="Pokemon logo" />
                </button>
            </div>
            <div className='SearchBar'>
                <input 
                    type="text" 
                    placeholder="Enter a pokemon name" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="fr">fr</option>
                <option value="en">en</option>
                <option value="ja">ja</option>
                <option value="it">it</option>
                <option value="es">es</option>
                <option value="de">de</option>
                <option value="ko">ko</option>
            </select>
        </header>
    );
};
