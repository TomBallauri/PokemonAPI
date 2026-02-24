import React from 'react';
import '../styles/movesModal.css';
import { useLocale } from '../context/LocaleContext';
import pokemons from '../assets/pokemons.json';

interface MovesModalProps {
    isOpen: boolean;
    moves: string[];
    onClose: () => void;
}

export const MovesModal: React.FC<MovesModalProps> = ({ isOpen, moves, onClose }) => {
    type LanguageKey =
        | "ja"
        | "en"
        | "it"
        | "es"
        | "de"
        | "fr"
        | "ko";


    const { language } = useLocale() as { language: LanguageKey };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2 className="modal-title">Moves</h2>
                <div className="moves-list">
                    {moves.map((move) => (
                        <div key={move} className="move-item">
                            {move}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
