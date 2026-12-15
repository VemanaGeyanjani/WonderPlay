
import { useState, useEffect, useRef } from "react";
import { PawPrint, Trophy, RotateCcw } from "lucide-react";
import "./WhackAPaw.css";
import { unlockPetAchievement } from "./petAchievementUtils";

const getToday = () => new Date().toDateString();

const createEmptyHoles = () => Array(9).fill(false);

function WhackAPaw({ coins, setCoins }) {
  const [holes, setHoles] = useState(createEmptyHoles);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [rewardClaimed, setRewardClaimed] = useState(
    localStorage.getItem("wonderplay-whack-reward") === getToday()
  );

  const scoreRef = useRef(0);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          clearInterval(timer);
          setIsPlaying(false);
          setGameOver(true);
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;

    const pawTimer = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * 9);

      setHoles(() =>
        Array.from({ length: 9 }, (_, index) => index === randomIndex)
      );
    }, 750);

    return () => clearInterval(pawTimer);
  }, [isPlaying]);

  useEffect(() => {
    if (!gameOver || scoreRef.current < 15) return;
    unlockPetAchievement("pawChampion");
    
    if (
      localStorage.getItem("wonderplay-whack-reward") !== getToday()
    ) {
      setCoins((previous) => previous + 10);

      localStorage.setItem(
        "wonderplay-whack-reward",
        getToday()
      );

      setRewardClaimed(true);
    }
  }, [gameOver, setCoins]);

  const startGame = () => {
    scoreRef.current = 0;
    setScore(0);
    setTimeLeft(30);
    setHoles(createEmptyHoles());
    setGameOver(false);
    setIsPlaying(true);
  };

  const hitPaw = (index) => {
    if (!isPlaying || !holes[index]) return;

    scoreRef.current += 1;
    setScore(scoreRef.current);
    setHoles((previous) =>
      previous.map((visible, i) => (i === index ? false : visible))
    );
  };

  return (
    <section className="whack-section">
      <div className="pet-section-heading">
        <div>
          <span className="petverse-label">QUICK PAWS, BIG FUN!</span>
          <h2>Whack-a-Paw! 🐾</h2>
          <p>Catch as many appearing paws as you can in 30 seconds!</p>
        </div>
      </div>

      <div className="whack-card">
        <div className="whack-header">
          <span><Trophy size={17} /> Score: {score}</span>
          <span>⏱️ {timeLeft}s</span>
          <span>🪙 {coins} Coins</span>
        </div>

        <div className="whack-grid">
          {holes.map((visible, index) => (
            <button
              key={index}
              type="button"
              className={`whack-hole ${visible ? "paw-visible" : ""}`}
              onClick={() => hitPaw(index)}
              disabled={!isPlaying || !visible}
              aria-label={visible ? "Catch paw" : "Empty hole"}
            >
              {visible ? <PawPrint size={35} /> : ""}
            </button>
          ))}
        </div>

        {!isPlaying && !gameOver && (
          <div className="whack-message">
            Ready to catch some paws? 💗
          </div>
        )}

        {gameOver && (
          <div className="whack-result">
            <div className="whack-trophy">🏆</div>
            <h3>Time's Up!</h3>
            <p>Your final score: {score}</p>

            {score >= 15 ? (
              rewardClaimed ? (
                <p>✨ Today's reward was already claimed!</p>
              ) : (
                <p>🎉 You earned 10 coins!</p>
              )
            ) : (
              <p>Reach 15 points next time to earn 10 coins!</p>
            )}
          </div>
        )}

        <button
          type="button"
          className="whack-start-button"
          onClick={startGame}
        >
          {gameOver ? <RotateCcw size={17} /> : <PawPrint size={17} />}
          {gameOver ? "Play Again" : "Start Game"}
        </button>
      </div>
    </section>
  );
}

export default WhackAPaw;
