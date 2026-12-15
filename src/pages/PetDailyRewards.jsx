
import { useState, useEffect } from "react";
import { Flame, Coins, Gift, CalendarDays } from "lucide-react";
import "./PetDailyRewards.css";

const STORAGE_KEY = "wonderplay-pet-daily-rewards";

const dailyRewards = [
  5, 10, 20, 10, 15, 20, 50,
  10, 10, 10, 10, 10, 10, 100
];

const getToday = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getDateDifference = (firstDate, secondDate) => {
  const first = new Date(`${firstDate}T00:00:00Z`);
  const second = new Date(`${secondDate}T00:00:00Z`);

  return Math.round(
    (second - first) / (1000 * 60 * 60 * 24)
  );
};

function PetDailyRewards({ coins, setCoins }) {
  const [streak, setStreak] = useState(0);
  const [todayReward, setTodayReward] = useState(0);
  const [alreadyClaimed, setAlreadyClaimed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const currentDay = streak > 0
    ? ((streak - 1) % 14) + 1
    : 0;

  useEffect(() => {
    const today = getToday();

    let saved = {};

    try {
      saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      ) || {};
    } catch {
      saved = {};
    }

    if (saved.lastClaimDate === today) {
      const day = ((saved.streak - 1) % 14) + 1;

      setStreak(saved.streak);
      setTodayReward(dailyRewards[day - 1]);
      setAlreadyClaimed(true);
      setLoaded(true);
      return;
    }

    let newStreak = 1;

    if (
      saved.lastClaimDate &&
      getDateDifference(saved.lastClaimDate, today) === 1
    ) {
      newStreak = (saved.streak || 0) + 1;
    }

    const rewardDay = ((newStreak - 1) % 14) + 1;
    const reward = dailyRewards[rewardDay - 1];

    const updatedData = {
      streak: newStreak,
      lastClaimDate: today
    };

    // Save before awarding to prevent duplicate claims.
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedData)
    );

    setStreak(newStreak);
    setTodayReward(reward);
    setAlreadyClaimed(true);
    setCoins((previous) => previous + reward);
    setLoaded(true);
  }, [setCoins]);

  if (!loaded) {
    return null;
  }

  return (
    <section className="pet-daily-rewards-section">

      <div className="pet-section-heading">
        <div>
          <span className="petverse-label">
            COME BACK EVERY DAY
          </span>

          <h2>Daily Login Rewards 🔥</h2>

          <p>
            Visit PetVerse daily and collect special rewards!
          </p>
        </div>
      </div>

      <div className="daily-reward-main-card">

        <div className="daily-streak-header">
          <div className="daily-streak-icon">
            <Flame size={35} />
          </div>

          <div>
            <span>YOUR CURRENT STREAK</span>
            <h3>{streak} {streak === 1 ? "Day" : "Days"} 🔥</h3>
          </div>
        </div>

        <div className="daily-reward-today">
          <Gift size={26} />

          <div>
            <span>Today's Login Reward</span>
            <strong>+{todayReward} Coins</strong>
          </div>

          <span className="daily-claimed-label">
            ✓ Claimed
          </span>
        </div>

        <p className="daily-reward-message">
          {alreadyClaimed
            ? "Your daily reward has been added to your coin balance. See you tomorrow! 💗"
            : "Open PetVerse every day to keep your streak going!"}
        </p>

        <div className="daily-calendar-heading">
          <CalendarDays size={21} />
          <h3>14-Day Reward Calendar</h3>
        </div>

        <div className="daily-reward-calendar">
          {dailyRewards.map((reward, index) => {
            const day = index + 1;
            const isCompleted = day <= currentDay;
            const isCurrent = day === currentDay;

            return (
              <div
                key={day}
                className={`daily-reward-day ${
                  isCompleted ? "day-completed" : ""
                } ${isCurrent ? "day-current" : ""}`}
              >
                <span className="daily-day-number">
                  Day {day}
                </span>

                <span className="daily-day-icon">
                  {isCompleted ? "🎁" : "🔒"}
                </span>

                <span className="daily-day-coins">
                  <Coins size={13} />
                  {reward}
                </span>

                {isCompleted && (
                  <span className="daily-day-status">
                    ✓
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="daily-reward-footer">
          <Coins size={19} />
          <span>Current Balance: {coins} Coins</span>
        </div>

      </div>
    </section>
  );
}

export default PetDailyRewards;
