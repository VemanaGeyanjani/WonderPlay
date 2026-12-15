
import { useState, useEffect } from "react";

import {
  Heart,
  PawPrint,
  Sparkles,
  Star,
  Utensils,
  Gamepad2,
  Moon,
  Coins
} from "lucide-react";

import "./PetVerse.css";
import PetMiniGames from "./PetMiniGames";
import WhackAPaw from "./WhackAPaw";
import PetAchievements from "./PetAchievements";
import { unlockPetAchievement } from "./petAchievementUtils";
import PetDailyRewards from "./PetDailyRewards";

// ========================================
// PET DATA
// ========================================

const initialPets = [
  {
    id: "bunny",
    name: "Snowball",
    type: "Bunny",
    emoji: "🐰",
    description: "A sweet little bunny who loves carrots.",
    color: "#ffe8ef"
  },
  {
    id: "cat",
    name: "Mochi",
    type: "Kitten",
    emoji: "🐱",
    description: "A playful kitten who loves cuddles.",
    color: "#eee5ff"
  },
  {
    id: "dog",
    name: "Cookie",
    type: "Puppy",
    emoji: "🐶",
    description: "A cheerful puppy who loves playing.",
    color: "#fff0d9"
  },
  {
    id: "fox",
    name: "Amber",
    type: "Fox",
    emoji: "🦊",
    description: "A curious fox who loves exploring.",
    color: "#ffe6d5"
  }
];

// ========================================
// PET EVOLUTION DATA
// ========================================

const petEvolutionForms = {
  bunny: { baby: "🐰", teen: "🐇", magical: "✨🐰" },
  cat: { baby: "🐱", teen: "😺", magical: "😻" },
  dog: { baby: "🐶", teen: "🐕", magical: "🐩✨" },
  fox: { baby: "🦊", teen: "🦊🍂", magical: "✨🦊✨" }
};

// ========================================
// DAILY PET MISSIONS
// ========================================

const dailyMissions = [
  {
    id: "feed",
    title: "Little Foodie",
    description: "Feed your pet 2 times.",
    target: 2,
    reward: 15,
    emoji: "🍎"
  },
  {
    id: "play",
    title: "Playtime Champion",
    description: "Play with your pet 3 times.",
    target: 3,
    reward: 20,
    emoji: "🎾"
  },
  {
    id: "sleep",
    title: "Sweet Dreams",
    description: "Help your pet sleep 2 times.",
    target: 2,
    reward: 15,
    emoji: "🌙"
  }
];

// ========================================
// ACCESSORIES DATA
// ========================================

const petAccessories = [
  {
    id: "bow",
    name: "Cute Bow",
    emoji: "🎀",
    price: 20,
    description: "A pretty little bow."
  },
  {
    id: "crown",
    name: "Royal Crown",
    emoji: "👑",
    price: 40,
    description: "Make your pet royalty!"
  },
  {
    id: "glasses",
    name: "Cool Sunglasses",
    emoji: "🕶️",
    price: 30,
    description: "For the coolest pet around."
  },
  {
    id: "flower",
    name: "Flower Crown",
    emoji: "🌸",
    price: 25,
    description: "A beautiful floral accessory."
  }
];

// ========================================
// DAILY REWARD HELPERS
// ========================================

const getToday = () => {
  const date = new Date();

  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
};

const getDefaultRewards = () => ({
  date: getToday(),
  feed: false,
  play: false,
  sleep: false
});

const getDefaultMissionProgress = () => ({
  feed: 0,
  play: 0,
  sleep: 0
});

// ========================================
// PETVERSE COMPONENT
// ========================================

function PetVerse({ coins, setCoins }) {
  const [selectedPet, setSelectedPet] = useState("bunny");

  // PET INTERACTION MESSAGES

  const [petMessage, setPetMessage] = useState(
    "Hello! I'm so happy to see you! 💗"
  );

  const petMessages = {
    bunny: [
      "Hop hop! Let's play! 🥕",
      "I love carrots! 🐰",
      "Can you give me a cuddle? 💗",
      "You're my best friend! ✨"
    ],
    cat: [
      "Meow! Pay attention to me! 🐱",
      "I love cozy naps! 😴",
      "Purr... you're wonderful! 💗",
      "Let's play with a ball of yarn! 🧶"
    ],
    dog: [
      "Woof woof! Let's play! 🐶",
      "You're my favorite human! 💗",
      "Throw me a ball! ⚽",
      "I'm so excited! ✨"
    ],
    fox: [
      "Let's go exploring! 🦊",
      "I found something magical! ✨",
      "You're my adventure buddy! 💗",
      "Hehe! Catch me if you can! 🍂"
    ]
  };

  const handlePetClick = () => {
    unlockPetAchievement("firstFriend");

    const messages = petMessages[selectedPet];

    const randomMessage =
      messages[Math.floor(Math.random() * messages.length)];

    setPetMessage(randomMessage);
  };

  // PURCHASED ACCESSORIES

  const [purchasedAccessories, setPurchasedAccessories] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("wonderplay-petverse-accessories")
      ) || [];
    } catch {
      return [];
    }
  });

  // EQUIPPED ACCESSORIES

  const [equippedAccessories, setEquippedAccessories] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("wonderplay-petverse-equipped")
      ) || {};
    } catch {
      return {};
    }
  });

  // PET STATS AND LEVEL SYSTEM

  const [petStats, setPetStats] = useState(() => {
    const savedStats = localStorage.getItem(
      "wonderplay-petverse-stats"
    );

    if (savedStats) {
      try {
        const parsed = JSON.parse(savedStats);

        return Object.fromEntries(
          initialPets.map((pet) => [
            pet.id,
            {
              happiness: parsed[pet.id]?.happiness ?? 70,
              hunger: parsed[pet.id]?.hunger ?? 70,
              energy: parsed[pet.id]?.energy ?? 70,
              level: parsed[pet.id]?.level ?? 1,
              xp: parsed[pet.id]?.xp ?? 0
            }
          ])
        );
      } catch {
        // Use default stats if saved data is invalid.
      }
    }

    return Object.fromEntries(
      initialPets.map((pet) => [
        pet.id,
        {
          happiness: 70,
          hunger: 70,
          energy: 70,
          level: 1,
          xp: 0
        }
      ])
    );
  });

  // DAILY REWARDS

  const [dailyRewards, setDailyRewards] = useState(() => {
    const saved = localStorage.getItem(
      "wonderplay-petverse-rewards"
    );

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        if (parsed.date === getToday()) {
          return parsed;
        }
      } catch {
        // Start with fresh rewards.
      }
    }

    return getDefaultRewards();
  });

  const [rewardMessage, setRewardMessage] = useState("");

  // DAILY MISSION PROGRESS

  const [missionProgress, setMissionProgress] = useState(() => {
    const saved = localStorage.getItem(
      "wonderplay-petverse-missions"
    );

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        if (parsed.date === new Date().toDateString()) {
          return {
            ...getDefaultMissionProgress(),
            ...parsed.progress
          };
        }
      } catch {
        // Start with fresh mission progress.
      }
    }

    return getDefaultMissionProgress();
  });

  const [claimedMissions, setClaimedMissions] = useState(() => {
    const saved = localStorage.getItem(
      "wonderplay-petverse-missions"
    );

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        if (parsed.date === new Date().toDateString()) {
          return parsed.claimed || [];
        }
      } catch {
        // Start with no claimed missions.
      }
    }

    return [];
  });

  // SAVE PET STATS

  useEffect(() => {
    localStorage.setItem(
      "wonderplay-petverse-stats",
      JSON.stringify(petStats)
    );
  }, [petStats]);

  // SAVE DAILY REWARDS

  useEffect(() => {
    localStorage.setItem(
      "wonderplay-petverse-rewards",
      JSON.stringify(dailyRewards)
    );
  }, [dailyRewards]);

  // SAVE DAILY MISSION PROGRESS

  useEffect(() => {
    localStorage.setItem(
      "wonderplay-petverse-missions",
      JSON.stringify({
        date: new Date().toDateString(),
        progress: missionProgress,
        claimed: claimedMissions
      })
    );
  }, [missionProgress, claimedMissions]);

  // CURRENT PET INFORMATION

  const currentPet = initialPets.find(
    (pet) => pet.id === selectedPet
  );

  const currentStats = petStats[selectedPet];

  // PET EVOLUTION STAGE

  const evolutionStage =
    currentStats.level >= 5
      ? "magical"
      : currentStats.level >= 3
      ? "teen"
      : "baby";

  const evolvedEmoji =
    petEvolutionForms[selectedPet][evolutionStage];

  const evolutionName = {
    baby: "Baby Form",
    teen: "Teen Form",
    magical: "Magical Form"
  }[evolutionStage];

  // CURRENT ACCESSORY

  const currentAccessory = petAccessories.find(
    (accessory) =>
      accessory.id === equippedAccessories[selectedPet]
  );

  // UPDATE PET STATS

  const updateStat = (stat, amount) => {
    setPetStats((previous) => ({
      ...previous,
      [selectedPet]: {
        ...previous[selectedPet],
        [stat]: Math.max(
          0,
          Math.min(
            100,
            previous[selectedPet][stat] + amount
          )
        )
      }
    }));
  };

  // PET EXPERIENCE (XP) SYSTEM

  const addPetXP = (amount) => {
    const oldStats = petStats[selectedPet];

    let newXP = oldStats.xp + amount;
    let newLevel = oldStats.level;

    while (newXP >= 100) {
      newXP -= 100;
      newLevel += 1;
    }

    if (newLevel >= 5) {
      unlockPetAchievement("risingStar");
    }

    setPetStats((previous) => ({
      ...previous,
      [selectedPet]: {
        ...previous[selectedPet],
        xp: newXP,
        level: newLevel
      }
    }));

    if (newLevel > oldStats.level) {
      setRewardMessage(
        `🎉 ${currentPet.name} reached Level ${newLevel}!`
      );
    }
  };

  // UPDATE DAILY MISSION PROGRESS

  const updateMissionProgress = (activity) => {
    const mission = dailyMissions.find(
      (item) => item.id === activity
    );

    if (!mission) return;

    const updatedProgress = {
      ...missionProgress,
      [activity]: Math.min(
        (missionProgress[activity] || 0) + 1,
        mission.target
      )
    };

    setMissionProgress(updatedProgress);

    const allCompleted = dailyMissions.every(
      (item) =>
        updatedProgress[item.id] >= item.target
    );

    if (allCompleted) {
      unlockPetAchievement("missionMaster");
    }
  };

  // CLAIM DAILY MISSION REWARD

  const claimMissionReward = (mission) => {
    const progress = missionProgress[mission.id] || 0;

    if (progress < mission.target) {
      setRewardMessage("Complete the mission first! 🐾");
      return;
    }

    if (claimedMissions.includes(mission.id)) {
      setRewardMessage("You already claimed this reward! 💗");
      return;
    }

    setCoins((previous) => previous + mission.reward);

    setClaimedMissions((previous) => [
      ...previous,
      mission.id
    ]);

    setRewardMessage(
      `🎉 You earned ${mission.reward} bonus coins!`
    );
  };

  // PET CARE AND DAILY COIN REWARDS

  const handleCareAction = (activity) => {
    const rewards = {
      feed: 5,
      play: 10,
      sleep: 5
    };

    const todayRewards =
      dailyRewards.date === getToday()
        ? dailyRewards
        : getDefaultRewards();

    if (todayRewards[activity]) {
      setDailyRewards(todayRewards);

      setRewardMessage(
        "You've already earned this reward today! 💗"
      );

      return;
    }

    const reward = rewards[activity];

    setCoins((previous) => previous + reward);

    const updatedRewards = {
      ...todayRewards,
      [activity]: true
    };

    setDailyRewards(updatedRewards);

    setRewardMessage(
      `Amazing! You earned ${reward} coins! 🪙`
    );
  };

  // BUY ACCESSORY

  const buyAccessory = (accessory) => {
    if (purchasedAccessories.includes(accessory.id)) {
      setRewardMessage(
        "You already own this accessory! 💗"
      );
      return;
    }

    if (coins < accessory.price) {
      setRewardMessage(
        "Not enough coins! Keep caring for your pets. 🪙"
      );
      return;
    }

    setCoins((previous) => previous - accessory.price);

    const updatedAccessories = [
      ...purchasedAccessories,
      accessory.id
    ];

    setPurchasedAccessories(updatedAccessories);
    unlockPetAchievement("fashionStar");

    localStorage.setItem(
      "wonderplay-petverse-accessories",
      JSON.stringify(updatedAccessories)
    );

    setRewardMessage(
      `${accessory.name} purchased successfully! 🎉`
    );
  };

  // EQUIP ACCESSORY

  const equipAccessory = (accessoryId) => {
    const updatedEquipment = {
      ...equippedAccessories,
      [selectedPet]: accessoryId
    };

    setEquippedAccessories(updatedEquipment);

    localStorage.setItem(
      "wonderplay-petverse-equipped",
      JSON.stringify(updatedEquipment)
    );

    setRewardMessage(
      "Accessory equipped successfully! ✨"
    );
  };

  // REMOVE ACCESSORY

  const removeAccessory = () => {
    const updatedEquipment = {
      ...equippedAccessories
    };

    delete updatedEquipment[selectedPet];

    setEquippedAccessories(updatedEquipment);

    localStorage.setItem(
      "wonderplay-petverse-equipped",
      JSON.stringify(updatedEquipment)
    );

    setRewardMessage(
      "Accessory removed! 💗"
    );
  };

  // PET STAT DISPLAY DATA

  const statItems = [
    {
      label: "Happiness",
      value: currentStats.happiness,
      emoji: "❤️",
      color: "#f17ca7"
    },
    {
      label: "Hunger",
      value: currentStats.hunger,
      emoji: "🍖",
      color: "#e9a34d"
    },
    {
      label: "Energy",
      value: currentStats.energy,
      emoji: "⚡",
      color: "#8c80e8"
    }
  ];

  // MAIN UI

  return (
    <div className="petverse-page">

      {/* HEADER */}

      <section className="petverse-header">

        <div>

          <span className="petverse-tag">
            <Sparkles size={15} />
            YOUR LITTLE PET PARADISE
          </span>

          <h1>
            Welcome to <span>PetVerse!</span> 🐾
          </h1>

          <p>
            Meet your adorable companions, make new friends
            and create wonderful memories together.
          </p>

        </div>

        <div className="petverse-header-art">
          🐰 🐱 🐶
          <span>✨</span>
        </div>

      </section>

      {/* DAILY LOGIN REWARDS */}

      <PetDailyRewards
        coins={coins}
        setCoins={setCoins}
      />

      {/* MAIN PET SECTION */}

      <section className="petverse-main">

        {/* PET DISPLAY */}

        <div className="pet-display-card">

          <div className="pet-display-top">

            <div>

              <span className="petverse-label">
                YOUR COMPANION
              </span>

              <h2>{currentPet.name}</h2>

              <p>{currentPet.type}</p>

            </div>

            <div className="pet-heart">
              <Heart size={20} fill="currentColor" />
            </div>

          </div>

          <div
            className="pet-character-area"
            style={{ background: currentPet.color }}
          >

            <div className="pet-sparkle sparkle-one">
              ✨
            </div>

            <div className="pet-sparkle sparkle-two">
              ⭐
            </div>

            <div
              className={`pet-character pet-${selectedPet}`}
              onClick={handlePetClick}
              title="Click your pet!"
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handlePetClick();
                }
              }}
            >

              <span className={`evolution-${evolutionStage}`}>
                {evolvedEmoji}
              </span>

              {currentAccessory && (
                <span className="equipped-accessory">
                  {currentAccessory.emoji}
                </span>
              )}

            </div>

            <div className="pet-shadow" />

          </div>

          <div className="pet-display-bottom">

            <div>

              <h3>
                {currentPet.name} is happy to see you!
              </h3>

              <p>{currentPet.description}</p>

              <p className="pet-evolution-label">
                ✨ {evolutionName}
              </p>

              <p className="pet-interaction-message">
                💬 {petMessage}
              </p>

            </div>

            <span className="pet-status">
              <span />
              Your little friend
            </span>

          </div>

        </div>

        {/* PET CARE */}

        <div className="pet-care-card">

          <div className="pet-care-heading">

            <h2>Pet Care 💗</h2>

            <p>Keep your little friend happy!</p>

            <div className="pet-coin-balance">

              <Coins size={18} />

              Your Coins: <strong>{coins}</strong>

            </div>

          </div>

          {/* PET LEVEL AND XP */}

          <div className="pet-level-card">

            <div className="pet-level-header">

              <h3>⭐ Level {currentStats.level}</h3>

              <span>{currentStats.xp}/100 XP</span>

            </div>

            <div className="pet-xp-track">

              <div
                className="pet-xp-fill"
                style={{
                  width: `${currentStats.xp}%`
                }}
              />

            </div>

            <p>
              Keep caring for your pet to level up! 🐾
            </p>

          </div>

          {/* PET STATS */}

          <div className="pet-stats">

            {statItems.map((stat) => (

              <div className="pet-stat" key={stat.label}>

                <div className="pet-stat-heading">

                  <span>
                    {stat.emoji} {stat.label}
                  </span>

                  <strong>{stat.value}/100</strong>

                </div>

                <div className="pet-stat-track">

                  <div
                    className="pet-stat-fill"
                    style={{
                      width: `${stat.value}%`,
                      background: stat.color
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

          {/* CARE BUTTONS */}

          <div className="pet-care-actions">

            <button
              onClick={() => {
                updateStat("hunger", 20);
                addPetXP(10);
                handleCareAction("feed");
                updateMissionProgress("feed");
              }}
            >
              <Utensils size={18} />
              Feed
              <small>+5 🪙</small>
            </button>

            <button
              onClick={() => {
                updateStat("happiness", 15);
                updateStat("energy", -10);
                addPetXP(20);
                handleCareAction("play");
                updateMissionProgress("play");
              }}
            >
              <Gamepad2 size={18} />
              Play
              <small>+10 🪙</small>
            </button>

            <button
              onClick={() => {
                updateStat("energy", 25);
                updateStat("hunger", -10);
                addPetXP(10);
                handleCareAction("sleep");
                updateMissionProgress("sleep");
              }}
            >
              <Moon size={18} />
              Sleep
              <small>+5 🪙</small>
            </button>

          </div>

          {/* REWARD MESSAGE */}

          {rewardMessage && (
            <div className="pet-reward-message">

              <Sparkles size={16} />

              {rewardMessage}

            </div>
          )}

          <div className="pet-care-note">

            <Sparkles size={16} />

            Every little action makes your pet special!

          </div>

        </div>

      </section>

      {/* PET SELECTION */}

      <section className="pet-selection-section">

        <div className="pet-section-heading">

          <div>

            <span className="petverse-label">
              FIND YOUR FRIEND
            </span>

            <h2>Choose Your Companion 🐾</h2>

            <p>
              Every pet has a special personality.
            </p>

          </div>

          <div className="pet-count">

            <PawPrint size={18} />

            {initialPets.length} Pets

          </div>

        </div>

        <div className="pet-selection-grid">

          {initialPets.map((pet) => (

            <button
              key={pet.id}
              className={`pet-choice-card ${
                selectedPet === pet.id ? "selected" : ""
              }`}
              onClick={() => {
                setSelectedPet(pet.id);
                setRewardMessage("");
                setPetMessage(
                  `Hello! I'm ${pet.name}! 💗`
                );
              }}
            >

              <div
                className="pet-choice-image"
                style={{ background: pet.color }}
              >

                <span>{pet.emoji}</span>

                {selectedPet === pet.id && (
                  <span className="pet-selected-star">
                    <Star size={16} fill="currentColor" />
                  </span>
                )}

              </div>

              <div className="pet-choice-info">

                <h3>{pet.name}</h3>

                <p>{pet.type}</p>

              </div>

              <span className="pet-choice-arrow">
                →
              </span>

            </button>

          ))}

        </div>

      </section>

      {/* DAILY PET MISSIONS */}

      <section className="pet-missions-section">

        <div className="pet-section-heading">

          <div>

            <span className="petverse-label">
              DAILY CHALLENGES
            </span>

            <h2>Pet Daily Missions 🏆</h2>

            <p>
              Complete little challenges and earn bonus coins!
            </p>

          </div>

        </div>

        <div className="pet-missions-grid">

          {dailyMissions.map((mission) => {

            const progress = missionProgress[mission.id] || 0;

            const completed =
              progress >= mission.target;

            const claimed =
              claimedMissions.includes(mission.id);

            return (

              <div
                className="pet-mission-card"
                key={mission.id}
              >

                <div className="pet-mission-emoji">
                  {mission.emoji}
                </div>

                <h3>{mission.title}</h3>

                <p>{mission.description}</p>

                <div className="pet-mission-progress-text">

                  <span>Progress</span>

                  <strong>
                    {progress}/{mission.target}
                  </strong>

                </div>

                <div className="pet-mission-track">

                  <div
                    className="pet-mission-fill"
                    style={{
                      width: `${(progress / mission.target) * 100}%`
                    }}
                  />

                </div>

                <div className="pet-mission-reward">
                  🪙 {mission.reward} Coins
                </div>

                <div className="pet-mission-status">
                  {claimed
                    ? "✅ Reward Claimed"
                    : completed
                    ? "🎉 Mission Completed!"
                    : "🐾 Keep Going!"}
                </div>

                <button
                  type="button"
                  className="pet-mission-claim"
                  disabled={!completed || claimed}
                  onClick={() => claimMissionReward(mission)}
                >
                  {claimed ? "Claimed" : "Claim Reward"}
                </button>

              </div>

            );

          })}

        </div>

      </section>

      {/* PET ACCESSORIES SHOP */}

      <section className="pet-accessories-section">

        <div className="pet-section-heading">

          <div>

            <span className="petverse-label">
              MAKE YOUR PET SPECIAL
            </span>

            <h2>Accessories Shop 🛍️</h2>

            <p>
              Buy adorable accessories for your little friend!
            </p>

          </div>

        </div>

        <div className="pet-accessories-grid">

          {petAccessories.map((accessory) => {

            const owned = purchasedAccessories.includes(
              accessory.id
            );

            const equipped =
              equippedAccessories[selectedPet] === accessory.id;

            return (

              <div
                className="pet-accessory-card"
                key={accessory.id}
              >

                <div className="pet-accessory-image">
                  {accessory.emoji}
                </div>

                <h3>{accessory.name}</h3>

                <p>{accessory.description}</p>

                <div className="pet-accessory-price">
                  🪙 {accessory.price} Coins
                </div>

                {!owned ? (

                  <button
                    type="button"
                    onClick={() => buyAccessory(accessory)}
                  >
                    Buy Now
                  </button>

                ) : equipped ? (

                  <button
                    type="button"
                    onClick={removeAccessory}
                  >
                    Remove Accessory
                  </button>

                ) : (

                  <button
                    type="button"
                    onClick={() => equipAccessory(accessory.id)}
                  >
                    Equip
                  </button>

                )}

              </div>

            );

          })}

        </div>

      </section>

      {/* PET MINI-GAMES */}

      <PetMiniGames
        coins={coins}
        setCoins={setCoins}
      />

      {/* WHACK-A-PAW GAME */}

      <WhackAPaw
        coins={coins}
        setCoins={setCoins}
      />

      {/* PET ACHIEVEMENT BADGES */}

      <PetAchievements
        coins={coins}
        setCoins={setCoins}
      />

      {/* FOOTER */}

      <section className="petverse-footer">

        <div>🌸</div>

        <h2>Little paws, big adventures!</h2>

        <p>
          A little love and care can make every day magical.
        </p>

      </section>

    </div>
  );
}

export default PetVerse;
