import React, { useState, useEffect } from 'react'; 
import './App.css';
import Card from './Card';

function App() {
  // State for our game
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [cards, setCards] = useState([]);
  const[clickedCards, setClickedCards] = useState([]);

  // Function to fetch anime characters
  const fetchAnimeCharacters = async () => {
    try {
      console.log("Fetching anime characters...");
      const response = await fetch('https://api.jikan.moe/v4/characters?page=1&limit=10');
      const data = await response.json();

      // Transform API data into what we need for our game
      const gameCards = data.data.map(character => ({
        id: character.mal_id,
        name: character.name,
        image: character.images.jpg.image_url
      }));

      setCards(gameCards);
      console.log("Characters loaded:", gameCards);
    } catch (error) {
      console.error("Error fetching characters:", error);
    }
  };

  // Function to shuffle array (Fisher-Yates shuffle)
  const shuffleArray = (array) => {
    const shuffled = [...array]; // Make a copy so we don't modify original
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; // Swap elements
    }
    return shuffled;
  }

  //Handle card clicks
  const handleCardClick = (cardId) => {
    // Check if this card was already clicked
    if (clickedCards.includes(cardId)) {
      // Game over! Reset everything
      console.log("Game Over! You clicked the same card twice.");

      // Update best score if current score is higher
      if (score > bestScore) {
        setBestScore(score);
      }

      // Reset game
      setScore(0);
      setClickedCards([]);

    } else {
      // Good click! Increase score and add to clicked cards
      console.log("Good click! Score increased.");
      const newScore = score + 1;
      setScore(newScore);
      setClickedCards([...clickedCards, cardId]);

      // Check if player won (clicked all cards)
      if (newScore === cards.length) {
        alert("you won! You clicked all cards without repeating!");
        // Update best score
        setBestScore(newScore);
        // Reset for new game
        setScore(0);
        setClickedCards([]);
      }
    }

    // Always shuffle cards after any click
    setCards(shuffleArray(cards));
  };

  // This runs when component first loads
  useEffect(() => {
    fetchAnimeCharacters();
  }, []); // Empty array means "run once when component mounts"

  return (
    <div className="App">
      <header>
        <h1>Anime Memory Card Game</h1>
        <div className="scoreboard">
          <p>Score: {score}</p>
          <p>Best Score: {bestScore}</p>
        </div>
      </header>

      <main>
        <div className="cards-grid">
          {cards.map(character => (
            <Card
              key={character.id}
              character={character}
              onCardClick={handleCardClick}
            />  
          ))}
        </div>
        {cards.length === 0 && <p>Loading anime characters...</p>}
      </main>
    </div>
  );
}

export default App;
