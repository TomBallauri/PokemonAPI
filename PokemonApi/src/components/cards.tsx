import React from 'react';
import '../styles/cards.css';
import pokemons from '../assets/pokemons.json';
import type from '../assets/types.json';
import '../styles/header.css';
import { useLocale } from '../context/LocaleContext';
import { Link } from 'react-router-dom';

export const Cards: React.FC = () => {
    type LanguageKey =
        | "ja"
        | "en"
        | "it"
        | "es"
        | "de"
        | "fr"
        | "ko";

    const { language } = useLocale() as { language: LanguageKey };

    return (
            <div className='cards-container'>
                {pokemons.map((pokemon) => (
                    <Link to={`/pokemon/${pokemon.id}`} key={pokemon.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div className="card">
                            <div className="card-number">
                                <h2 className="pokemon-number">N°{pokemon.id}</h2>
                            </div>
                            <div className="card-name">
                                <h2 className="pokemon-name">{pokemon.names[language]}</h2>
                            </div>
                            <div className="card-body">
                                <img src={pokemon.image} className="pokemon-picture" alt="logo" />
                            </div>
                            <div className="card-footer">
                                {pokemon.types.map((typeName) => (
                                    <div
                                        key={typeName}
                                        className="type-badge"
                                        style={{ backgroundColor: type[typeName as keyof typeof type].backgroundColor }}>
                                        {type[typeName as keyof typeof type].translations[language]}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
    );
};
