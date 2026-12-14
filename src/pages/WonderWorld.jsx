
import { Canvas } from "@react-three/fiber";
import {
  Sparkles,
  ArrowLeft,
  MousePointer2
} from "lucide-react";
import { Link } from "react-router-dom";

import IslandScene from "../worlds/IslandScene";

function WonderWorld({
  onCollectStar,
  starCollected,
  onOpenTreasureChest,
  chestOpened,
  onPetBunny,
  petPetted,
  onFeedBunny,
  petHappiness
}) {
  return (
    <main className="wonder-page">

      <div className="wonder-header">
        <div>
          <span className="section-label">
            <Sparkles size={15} />
            YOUR MAGICAL ADVENTURE
          </span>

          <h1>Welcome to WonderWorld! 🏝️</h1>

          <p>
            Explore your floating island and discover
            magical surprises.
          </p>
        </div>

        <Link to="/" className="back-button">
          <ArrowLeft size={17} />
          Home
        </Link>
      </div>

      <div className="island-container">

        <div className="island-badge">
          <Sparkles size={15} />
          FLOATING ISLAND
        </div>

        <Canvas
          camera={{
            position: [7, 6, 9],
            fov: 45
          }}
          shadows="percentage"
        >
          <IslandScene
            onCollectStar={onCollectStar}
            starCollected={starCollected}
            onOpenTreasureChest={onOpenTreasureChest}
            chestOpened={chestOpened}
            onPetBunny={onPetBunny}
            petPetted={petPetted}
            onFeedBunny={onFeedBunny}
            petHappiness={petHappiness}
          />
        </Canvas>

        <div className="island-instructions">
          <MousePointer2 size={16} />
          WASD / Arrow Keys to move · E to open chest ·
          Drag to rotate · Scroll to zoom
        </div>

      </div>

      <div className="island-message">

        {chestOpened ? (
          <>
            <span>💰</span>
            <p>You opened the treasure chest! +20 coins earned!</p>
          </>
        ) : starCollected ? (
          <>
            <span>🎉</span>
            <p>You found the magical star! +10 coins earned!</p>
          </>
        ) : (
          <>
            <span>⭐</span>
            <p>Explore the island and discover its hidden treasures!</p>
          </>
        )}

      </div>

    </main>
  );
}

export default WonderWorld;
