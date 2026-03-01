import React from 'react';
import { Link } from 'react-router-dom';
import pokemons from '../assets/pokemons.json';
import types from '../assets/types.json';
import { useLocale } from '../context/LocaleContext';
import '../styles/cards.css';

type LanguageKey = 'ja' | 'en' | 'it' | 'es' | 'de' | 'fr' | 'ko';

interface CardsProps {
  searchQuery?: string;
}

export const Cards: React.FC<CardsProps> = ({ searchQuery = '' }) => {
  const { language } = useLocale();

  // Filter pokemons based on search query (case-insensitive)
  const filteredPokemons = React.useMemo(() => {
    if (!searchQuery) return pokemons;
    
    const lowerCaseQuery = searchQuery.toLowerCase();
    return pokemons.filter((pokemon) => {
      const pokemonName = pokemon.names[language as LanguageKey].toLowerCase();
      return pokemonName.includes(lowerCaseQuery);
    });
  }, [searchQuery, language]);

  return (
    <div className="cards-container">
      {filteredPokemons.map((pokemon) => (
        <Link
          to={`/pokemon/${pokemon.id}`}
          key={pokemon.id}
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="card">
            <div className="card-number">
              <h2 className="pokemon-number">N°{pokemon.id}</h2>
            </div>

            <div className="card-name">
              <h2 className="pokemon-name">
                {pokemon.names[language as LanguageKey]}
              </h2>
            </div>

            <div className="card-body">
              <img
                src={pokemon.image}
                className="pokemon-picture"
                alt={pokemon.names[language as LanguageKey]}
              />
            </div>

            <div className="card-footer">
              {pokemon.types.map((typeName) => (
                <div
                  key={typeName}
                  className="type-badge"
                  style={{
                    backgroundColor: types[typeName as keyof typeof types].backgroundColor,
                  }}
                >
                  {types[typeName as keyof typeof types].translations[language as LanguageKey]}
                </div>
              ))}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};
