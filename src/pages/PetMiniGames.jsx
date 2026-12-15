
import { useState } from "react";
import { Sparkles, Trophy, RotateCcw } from "lucide-react";
import "./PetMiniGames.css";
import { unlockPetAchievement } from "./petAchievementUtils";

const createCards = () => {
  const symbols = ["🐰", "🐱", "🐶"];

  const cards = symbols.flatMap((symbol, index) => [
    { id: index * 2, symbol },
    { id: index * 2 + 1, symbol }
  ]);

  return [...cards].sort(() => Math.random() - 0.5);
};

const getToday = () => new Date().toDateString();

function PetMiniGames({ coins, setCoins }) {
  const [cards, setCards] = useState(createCards);
  const [firstCard, setFirstCard] = useState(null);
  const [secondCard, setSecondCard] = useState(null);
  const [matchedCards, setMatchedCards] = useState([]);
  const [message, setMessage] = useState(
    "Find all three matching pairs! 💗"
  );

  const [rewardClaimed, setRewardClaimed] = useState(() => {
    return (
      localStorage.getItem("wonderplay-memory-reward") === getToday()
    );
  });

  const gameWon = matchedCards.length === cards.length;

  const handleCardClick = (card) => {
    if (
      gameWon ||
      matchedCards.includes(card.id) ||
      firstCard?.id === card.id ||
      secondCard
    ) {
      return;
    }

    if (!firstCard) {
      setFirstCard(card);
      setMessage("Find its matching card! 👀");
      return;
    }

    setSecondCard(card);

    if (firstCard.symbol === card.symbol) {
      const updatedMatches = [
        ...matchedCards,
        firstCard.id,
        card.id
      ];

      setMatchedCards(updatedMatches);
      setFirstCard(null);
      setSecondCard(null);

      if (updatedMatches.length === cards.length) {
        setMessage("You found every pair! Amazing! 🎉");
        unlockPetAchievement("memoryMaster");
        
        if (
          localStorage.getItem("wonderplay-memory-reward") !==
          getToday()
        ) {
          setCoins((previous) => previous + 10);

          localStorage.setItem(
            "wonderplay-memory-reward",
            getToday()
          );

          setRewardClaimed(true);
        }
      } else {
        setMessage("It's a match! Great job! ✨");
      }
    } else {
      setMessage("Not a match! Try again. 💕");
    }
  };

  const hideCards = () => {
    setFirstCard(null);
    setSecondCard(null);
    setMessage("Keep trying! You can do it! 🐾");
  };

  const restartGame = () => {
    setCards(createCards());
    setFirstCard(null);
    setSecondCard(null);
    setMatchedCards([]);
    setMessage("Find all three matching pairs! 💗");
  };

  return (
    <section className="pet-minigames-section">

      <div className="pet-section-heading">
        <div>
          <span className="petverse-label">
            FUN TIME WITH YOUR PET
          </span>

          <h2>Pet Mini-Games 🎮</h2>

          <p>
            Play little games, find matching pairs and earn rewards!
          </p>
        </div>
      </div>

      <div className="memory-game-card">

        <div className="memory-game-header">
          <div>
            <h3>🐾 Pet Memory Match</h3>
            <p>Find all three matching pairs.</p>
          </div>

          <div className="memory-game-coins">
            <Sparkles size={17} />
            {coins} Coins
          </div>
        </div>

        <div className="memory-game-info">
          <span>
            <Trophy size={16} />
            Matches: {matchedCards.length / 2}/3
          </span>

          <span>
            🪙 Reward: 10 Coins
          </span>
        </div>

        <div className="memory-game-grid">

          {cards.map((card) => {
            const isMatched = matchedCards.includes(card.id);

            const isVisible =
              isMatched ||
              firstCard?.id === card.id ||
              secondCard?.id === card.id;

            return (
              <button
                type="button"
                key={card.id}
                className={`memory-card ${
                  isVisible ? "memory-card-open" : ""
                } ${
                  isMatched ? "memory-card-matched" : ""
                }`}
                onClick={() => handleCardClick(card)}
                disabled={isMatched || gameWon}
                aria-label={
                  isVisible ? card.symbol : "Hidden memory card"
                }
              >
                {isVisible ? card.symbol : "❔"}
              </button>
            );
          })}

        </div>

        <div className="memory-game-message">
          {message}
        </div>

        {secondCard && !gameWon && (
          <button
            type="button"
            className="memory-game-button"
            onClick={hideCards}
          >
            Hide Cards
          </button>
        )}

        {gameWon && (
          <div className="memory-game-win">

            <div className="memory-game-trophy">
              🏆
            </div>

            <h3>You Won!</h3>

            <p>
              You found all the matching pairs!
            </p>

            {rewardClaimed ? (
              <p className="memory-reward-message">
                ✨ Today's 10 coin reward has already been claimed!
              </p>
            ) : (
              <p className="memory-reward-message">
                🎉 You earned 10 coins!
              </p>
            )}

          </div>
        )}

        <button
          type="button"
          className="memory-game-restart"
          onClick={restartGame}
        >
          <RotateCcw size={17} />
          Play Again
        </button>

      </div>

    </section>
  );
}

export default PetMiniGames;
