import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import pokemons from '../assets/pokemons.json';
import types from '../assets/types.json';
import { useLocale } from '../context/LocaleContext';
import { MovesPopUp } from './MovesPopUp';
import '../styles/pokemonDetail.css';

type LanguageKey = 'ja' | 'en' | 'it' | 'es' | 'de' | 'fr' | 'ko';

export const PokemonDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { language } = useLocale();
  const navigate = useNavigate();
  const [isMovesModalOpen, setIsMovesModalOpen] = React.useState(false);

  const pokemon = pokemons.find((p) => p.id === parseInt(id!));

  if (!pokemon) {
    return (
        <div className="detail-not-found-box">
            <div className="detail-not-found">

              <img src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWQ5MmJ5NHYzcmRrZjQ5dXVseHVoanRvbDloYnpoOWc4bmNkYjZsbyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/G7rSYPWEeTjY4/giphy.gif" alt="Not found" />
                <div className="detail-not-found-error">404</div>
                <div className="detail-not-found-subtext">La page que vous cherchez n'existe pas</div>
              <button onClick={() => navigate('/')}>← Retour à la liste</button>
            </div>
        </div>
    );
  }

  const pokemonName = pokemon.names[language as LanguageKey];

  return (
    <div className="detail-container">
      <button onClick={() => navigate('/')} className="detail-back-button">
       ← Retour à la liste
      </button>

      <div className="detail-card">
        <h1>{pokemonName}</h1>

        <img src={pokemon.image} alt={pokemonName} className="detail-image" />

        <div className="detail-info">
          <p>
            <strong>N°</strong> {pokemon.id}
          </p>
          <p>
            <strong>Height:</strong> {pokemon.height / 10}m
          </p>
          <p>
            <strong>Weight:</strong> {pokemon.weight / 10}kg
          </p>
        </div>

        <div className="detail-section">
          <h3>Types</h3>
          <div className="detail-types">
            {pokemon.types.map((typeName) => (
              <div
                key={typeName}
                className="detail-type-badge"
                style={{
                  backgroundColor: types[typeName as keyof typeof types].backgroundColor,
                }}
              >
                {types[typeName as keyof typeof types].translations[language as LanguageKey]}
              </div>
            ))}
          </div>
        </div>

        <div className="detail-section">
          <button
            className="detail-moves-button"
            onClick={() => setIsMovesModalOpen(true)}>
            MOVES
          </button>
        </div>
      </div>

      <MovesPopUp
        isOpen={isMovesModalOpen}
        moves={pokemon.moves}
        onClose={() => setIsMovesModalOpen(false)}
      />
    </div>
  );
};
