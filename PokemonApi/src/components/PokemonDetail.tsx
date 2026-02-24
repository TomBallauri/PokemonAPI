import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/pokemonDetail.css';
import pokemons from '../assets/pokemons.json';
import type from '../assets/types.json';
import { useLocale } from '../context/LocaleContext';
import { MovesModal } from './MovesPopUp';

export const PokemonDetail: React.FC = () => {
    type LanguageKey =
        | "ja"
        | "en"
        | "it"
        | "es"
        | "de"
        | "fr"
        | "ko";

    const { id } = useParams<{ id: string }>();
    const { language } = useLocale() as { language: LanguageKey };
    const navigate = useNavigate();
    const [isMovesModalOpen, setIsMovesModalOpen] = React.useState(false);

    const pokemon = pokemons.find((p) => p.id === parseInt(id!));

    if (!pokemon) {
        return (
            <div className="detail-not-found">
                <h2>Pokémon not found</h2>
                <button onClick={() => navigate('/')}>Back to list</button>
            </div>
        );
    }

    return (
        <div className="detail-container">
            <button onClick={() => navigate('/')} className="detail-back-button">
                ← Back to list
            </button>
            
            <div className="detail-card">
                <h1>{pokemon.names[language]}</h1>
                
                <img 
                    src={pokemon.image} 
                    alt={pokemon.names[language]}
                    className="detail-image"
                />
                
                <div className="detail-info">
                    <p><strong>N°</strong> {pokemon.id}</p>
                    <p><strong>Height:</strong> {pokemon.height / 10}m</p>
                    <p><strong>Weight:</strong> {pokemon.weight / 10}kg</p>
                </div>

                <div className="detail-section">
                    <h3>Types</h3>
                    <div className="detail-types">
                        {pokemon.types.map((typeName) => (
                            <div
                                key={typeName}
                                className="detail-type-badge"
                                style={{
                                    backgroundColor: type[typeName as keyof typeof type].backgroundColor,
                                }}>
                                {type[typeName as keyof typeof type].translations[language]}
                            </div>
                        ))}
                    </div>
        </div>

        <div className="detail-section">
            <button 
                className="detail-moves-button"
                onClick={() => setIsMovesModalOpen(true)}
            >
                MOVES
            </button>
        </div>
    </div>

    <MovesModal 
        isOpen={isMovesModalOpen}
        moves={pokemon.moves}
        onClose={() => setIsMovesModalOpen(false)}
    />
</div>
    );
};
