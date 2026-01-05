import React from 'react';
import '../styles/cards.css';
import pokemons from '../assets/pokemons.json';
import type from '../assets/types.json';
import '../styles/header.css';

export const Cards: React.FC = () => {
    return (
        <div className='cards-container'>
            {pokemons.map((pokemon) => (
                <div key={pokemon.id} className="card">
                    <div className="card-number">
                        <h2 className="pokemon-number">N°{pokemon.id}</h2>
                    </div>
                    <div className="card-name">
                        <h2 className="pokemon-name">{pokemon.names.fr}</h2>
                    </div>
                    <div className="card-body">
                        <img src={pokemon.image} className="pokemon-picture" alt="logo" />
                    </div>
                    <div className="card-footer">
                        {pokemon.types.map((typeName: string) => (
                            <div
                                key={typeName}
                                className="type-badge"
                                style={{ backgroundColor: type[typeName as keyof typeof type].backgroundColor }}>
                                {type[typeName as keyof typeof type].translations.fr}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};
