
import { useState, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ComingSoon from "./pages/ComingSoon";
import WonderWorld from "./pages/WonderWorld";
import Achievements from "./pages/Achievements";
import CoinShop from "./pages/CoinShop";

import "./styles/global.css";
import "./styles/layout.css";
import "./styles/notifications.css";

function App() {

  // Coins
  const [coins, setCoins] = useState(() => {
    const savedCoins = localStorage.getItem("wonderplay-coins");
    return savedCoins !== null ? Number(savedCoins) : 100;
  });

  // Bunny happiness
  const [petHappiness, setPetHappiness] = useState(() => {
    const savedHappiness = localStorage.getItem("wonderplay-happiness");
    return savedHappiness !== null ? Number(savedHappiness) : 50;
  });

  // Daily reward
  const [claimed, setClaimed] = useState(() => {
    return localStorage.getItem("wonderplay-daily-claimed") === "true";
  });

  // Collectibles
  const [starCollected, setStarCollected] = useState(() => {
    return localStorage.getItem("wonderplay-star") === "true";
  });

  const [chestOpened, setChestOpened] = useState(() => {
    return localStorage.getItem("wonderplay-chest") === "true";
  });

  const [petPetted, setPetPetted] = useState(() => {
    return localStorage.getItem("wonderplay-bunny-petted") === "true";
  });

  // Bunny feeding
  const [bunnyFed, setBunnyFed] = useState(() => {
    return localStorage.getItem("wonderplay-bunny-fed") === "true";
  });

  // Achievements
  const [achievements, setAchievements] = useState(() => {
    const savedAchievements = localStorage.getItem("wonderplay-achievements");

    return savedAchievements
      ? JSON.parse(savedAchievements)
      : {
          starCollector: false,
          treasureHunter: false,
          bunnyFriend: false,
          carrotChef: false
        };
  });

  // Notifications
  const [notification, setNotification] = useState(null);

  // Save coins
  useEffect(() => {
    localStorage.setItem("wonderplay-coins", coins);
  }, [coins]);

  // Save happiness
  useEffect(() => {
    localStorage.setItem("wonderplay-happiness", petHappiness);
  }, [petHappiness]);

  // Save daily reward
  useEffect(() => {
    localStorage.setItem("wonderplay-daily-claimed", claimed);
  }, [claimed]);

  // Save collectibles
  useEffect(() => {
    localStorage.setItem("wonderplay-star", starCollected);
  }, [starCollected]);

  useEffect(() => {
    localStorage.setItem("wonderplay-chest", chestOpened);
  }, [chestOpened]);

  useEffect(() => {
    localStorage.setItem("wonderplay-bunny-petted", petPetted);
  }, [petPetted]);

  // Save bunny feeding
  useEffect(() => {
    localStorage.setItem("wonderplay-bunny-fed", bunnyFed);
  }, [bunnyFed]);

  // Save achievements
  useEffect(() => {
    localStorage.setItem(
      "wonderplay-achievements",
      JSON.stringify(achievements)
    );
  }, [achievements]);

  // Automatically hide achievement notification
  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);
    }, 3500);

    return () => clearTimeout(timer);
  }, [notification]);

  // Unlock achievement and display notification
  const unlockAchievement = (id, title, description) => {
    setAchievements((previous) => ({
      ...previous,
      [id]: true
    }));

    setNotification({
      title,
      description
    });
  };

  // Daily reward
  const claimReward = () => {
    if (!claimed) {
      setCoins((previous) => previous + 20);
      setClaimed(true);
    }
  };

  // Collect star
  const collectStar = () => {
    if (!starCollected) {
      setCoins((previous) => previous + 10);
      setStarCollected(true);

      unlockAchievement(
        "starCollector",
        "Star Collector",
        "You discovered a magical star!"
      );
    }
  };

  // Open treasure chest
  const openTreasureChest = () => {
    if (!chestOpened) {
      setCoins((previous) => previous + 20);
      setChestOpened(true);

      unlockAchievement(
        "treasureHunter",
        "Treasure Hunter",
        "You discovered the island's hidden treasure!"
      );
    }
  };

  // Pet bunny
  const petBunny = () => {
    if (!petPetted) {
      setCoins((previous) => previous + 5);
      setPetPetted(true);

      unlockAchievement(
        "bunnyFriend",
        "Bunny's Best Friend",
        "Your bunny loves spending time with you!"
      );
    }
  };

  // Feed bunny
  const feedBunny = () => {
    setPetHappiness((previous) =>
      Math.min(previous + 20, 100)
    );

    if (!bunnyFed) {
      unlockAchievement(
        "carrotChef",
        "Carrot Chef",
        "You fed your adorable bunny a carrot!"
      );

      setBunnyFed(true);
    }
  };

  return (
    <BrowserRouter>
      <div className="app">

        <Navbar
          coins={coins}
          stars={starCollected ? 1 : 0}
        />

        {notification && (
          <div className="achievement-notification">
            <button
              className="notification-close"
              onClick={() => setNotification(null)}
            >
              ×
            </button>

            <div className="notification-emoji">🏆</div>

            <div>
              <strong>Achievement Unlocked!</strong>
              <h3>{notification.title}</h3>
              <p>{notification.description}</p>
            </div>
          </div>
        )}

        <Routes>

          <Route
            path="/"
            element={
              <Home
                coins={coins}
                onClaimReward={claimReward}
                claimed={claimed}
              />
            }
          />

          <Route
            path="/wonderworld"
            element={
              <WonderWorld
                onCollectStar={collectStar}
                starCollected={starCollected}
                onOpenTreasureChest={openTreasureChest}
                chestOpened={chestOpened}
                onPetBunny={petBunny}
                petPetted={petPetted}
                onFeedBunny={feedBunny}
                petHappiness={petHappiness}
              />
            }
          />

          <Route
            path="/petverse"
            element={
              <ComingSoon
                title="PetVerse"
                emoji="🐻"
                description="Your adorable virtual companions are coming."
              />
            }
          />

          <Route
            path="/colorquest"
            element={
              <ComingSoon
                title="ColorQuest"
                emoji="🎨"
                description="Mix colors and discover your creativity."
              />
            }
          />

          <Route
            path="/pixelstudio"
            element={
              <ComingSoon
                title="Pixel Studio"
                emoji="🖍️"
                description="Create your own digital masterpieces."
              />
            }
          />

          <Route
            path="/achievements"
            element={
              <Achievements achievements={achievements} />
            }
          />

          <Route
            path="/shop"
            element={
              <CoinShop
                coins={coins}
                setCoins={setCoins}
              />
            }
          />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
