import React from 'react';
import './Card.css';

function Card({ character, onCardClick }) {
    const handleClick = () => {
        onCardClick(character.id);
    };

    return (
        <div className="card" onClick={handleClick}>
            <img
                src={character.image}
                alt={character.name}
                onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/200x200?text=No+Image';
                }}
            />
            <h3>{character.name}</h3>    
        </div>
    );
}

export default Card;