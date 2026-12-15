
import { useState, useEffect } from "react";
import { Trophy, Lock, Sparkles, Coins } from "lucide-react";
import "./PetAchievements.css";

const achievements = [
  {
    id: "firstFriend",
    name: "First Friend",
    description: "Interact with a pet.",
    emoji: "🐾",
    reward: 10
  },
  {
    id: "risingStar",
    name: "Rising Star",
    description: "Reach Level 5 with any pet.",
    emoji: "⭐",
    reward: 25
  },
  {
    id: "memoryMaster",
    name: "Memory Master",
    description: "Win Pet Memory Match.",
    emoji: "🧠",
    reward: 20
  },
  {
    id: "pawChampion",
    name: "Paw Champion",
    description: "Score 15 or more in Whack-a-Paw.",
    emoji: "🐶",
    reward: 25
  },
  {
    id: "missionMaster",
    name: "Mission Master",
    description: "Complete all three daily missions.",
    emoji: "🎯",
    reward: 30
  },
  {
    id: "fashionStar",
    name: "Fashion Star",
    description: "Purchase your first accessory.",
    emoji: "👑",
    reward: 15
  }
];

function PetAchievements({ coins, setCoins }) {
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("wonderplay-pet-achievements")
      ) || [];
    } catch {
      return [];
    }
  });

  const [claimedRewards, setClaimedRewards] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("wonderplay-pet-achievement-rewards")
      ) || [];
    } catch {
      return [];
    }
  });

  // Save unlocked achievements
  useEffect(() => {
    localStorage.setItem(
      "wonderplay-pet-achievements",
      JSON.stringify(unlocked)
    );
  }, [unlocked]);

  // Listen for newly unlocked achievements
  useEffect(() => {
    const updateAchievements = () => {
      try {
        setUnlocked(
          JSON.parse(
            localStorage.getItem("wonderplay-pet-achievements")
          ) || []
        );
      } catch {
        setUnlocked([]);
      }
    };

    window.addEventListener(
      "pet-achievements-updated",
      updateAchievements
    );

    return () => {
      window.removeEventListener(
        "pet-achievements-updated",
        updateAchievements
      );
    };
  }, []);

  // Automatically award each achievement reward only once
  useEffect(() => {
    const newRewards = achievements.filter(
      (achievement) =>
        unlocked.includes(achievement.id) &&
        !claimedRewards.includes(achievement.id)
    );

    if (newRewards.length === 0) return;

    const updatedClaimedRewards = [
      ...claimedRewards,
      ...newRewards.map((achievement) => achievement.id)
    ];

    // Save first to prevent duplicate rewards
    localStorage.setItem(
      "wonderplay-pet-achievement-rewards",
      JSON.stringify(updatedClaimedRewards)
    );

    setClaimedRewards(updatedClaimedRewards);

    const totalReward = newRewards.reduce(
      (total, achievement) => total + achievement.reward,
      0
    );

    setCoins((previous) => previous + totalReward);
  }, [unlocked, claimedRewards, setCoins]);

  const unlockedCount = unlocked.length;

  const totalCoinsEarned = achievements
    .filter((achievement) =>
      claimedRewards.includes(achievement.id)
    )
    .reduce(
      (total, achievement) => total + achievement.reward,
      0
    );

  return (
    <section className="pet-achievements-section">
      <div className="pet-section-heading">
        <div>
          <span className="petverse-label">
            CELEBRATE YOUR PROGRESS
          </span>

          <h2>Pet Achievement Badges 🏆</h2>

          <p>
            Collect special badges and earn bonus coins!
          </p>
        </div>
      </div>

      <div className="pet-achievement-summary">
        <Trophy size={24} />

        <div>
          <strong>
            {unlockedCount}/{achievements.length} Badges Unlocked
          </strong>

          <p>Keep playing to collect them all!</p>
        </div>
      </div>

      <div className="pet-achievement-reward-summary">
        <Coins size={22} />

        <div>
          <strong>{totalCoinsEarned} Bonus Coins Earned</strong>
          <p>Earn coins by unlocking achievement badges!</p>
        </div>
      </div>

      <div className="pet-achievement-grid">
        {achievements.map((achievement) => {
          const isUnlocked = unlocked.includes(achievement.id);
          const rewardClaimed = claimedRewards.includes(
            achievement.id
          );

          return (
            <div
              className={`pet-achievement-card ${
                isUnlocked ? "unlocked" : "locked"
              }`}
              key={achievement.id}
            >
              <div className="pet-achievement-icon">
                {isUnlocked ? (
                  achievement.emoji
                ) : (
                  <Lock size={30} />
                )}
              </div>

              <h3>{achievement.name}</h3>

              <p>{achievement.description}</p>

              <span className="pet-achievement-reward">
                <Coins size={15} />
                +{achievement.reward} Coins
              </span>

              <span className="pet-achievement-status">
                {isUnlocked ? (
                  <>
                    <Sparkles size={14} />
                    {rewardClaimed
                      ? "Unlocked • Reward Claimed"
                      : "Unlocked"}
                  </>
                ) : (
                  "Not unlocked yet"
                )}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default PetAchievements;
