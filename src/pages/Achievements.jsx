
import "./Achievements.css";

function Achievements({ achievements }) {
  const achievementList = [
    {
      id: "starCollector",
      title: "Star Collector",
      description: "Collected the magical floating star.",
      emoji: "⭐"
    },
    {
      id: "treasureHunter",
      title: "Treasure Hunter",
      description: "Discovered the island's hidden treasure.",
      emoji: "🧰"
    },
    {
      id: "bunnyFriend",
      title: "Bunny's Best Friend",
      description: "Spent some quality time with your bunny.",
      emoji: "🐰"
    },
    {
      id: "carrotChef",
      title: "Carrot Chef",
      description: "Fed your adorable bunny a carrot.",
      emoji: "🥕"
    }
  ];

  const unlockedCount = achievementList.filter(
    (achievement) => achievements?.[achievement.id]
  ).length;

  const progress = (unlockedCount / achievementList.length) * 100;

  return (
    <div className="achievements-page">

      <div className="achievements-header">
        <span className="achievement-heading-icon">🏆</span>

        <h1>Your Achievements</h1>

        <p>
          Celebrate every little adventure in WonderPlay!
        </p>
      </div>

      <div className="achievement-progress">
        <div className="progress-info">
          <span>Achievement Progress</span>
          <strong>
            {unlockedCount} / {achievementList.length} Unlocked
          </strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="achievement-grid">
        {achievementList.map((achievement) => {
          const unlocked = achievements?.[achievement.id];

          return (
            <div
              key={achievement.id}
              className={`achievement-card ${
                unlocked ? "unlocked" : "locked"
              }`}
            >
              <div className="achievement-emoji">
                {unlocked ? achievement.emoji : "🔒"}
              </div>

              <div className="achievement-details">
                <h3>{achievement.title}</h3>

                <p>{achievement.description}</p>

                <span className="achievement-status">
                  {unlocked ? "✓ Unlocked" : "Not unlocked yet"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {unlockedCount === achievementList.length && (
        <div className="all-achievements">
          🎉 Amazing! You've unlocked every achievement!
        </div>
      )}

    </div>
  );
}

export default Achievements;
