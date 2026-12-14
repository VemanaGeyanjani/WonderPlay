
import { useState, useEffect } from "react";
import "./CoinShop.css";

function CoinShop({ coins, setCoins }) {
  const [purchasedItems, setPurchasedItems] = useState(() => {
  const savedItems = localStorage.getItem("wonderplay-purchases");

  return savedItems ? JSON.parse(savedItems) : [];
});

  const items = [
    {
      id: 1,
      name: "Magic Butterfly",
      emoji: "🦋",
      price: 50,
      description: "A magical companion for your adventures."
    },
    {
      id: 2,
      name: "Flower Crown",
      emoji: "🌸",
      price: 30,
      description: "A beautiful crown made of flowers."
    },
    {
      id: 3,
      name: "Golden Star",
      emoji: "🌟",
      price: 75,
      description: "A shining star for a special explorer."
    },
    {
      id: 4,
      name: "Bunny House",
      emoji: "🏡",
      price: 100,
      description: "A cozy little home for your bunny."
    }
  ];

  const buyItem = (item) => {
    if (purchasedItems.includes(item.id)) {
      return;
    }

    if (coins < item.price) {
      alert("Not enough coins! Keep exploring to earn more.");
      return;
    }

    setCoins((previousCoins) => previousCoins - item.price);

    setPurchasedItems((previous) => [
      ...previous,
      item.id
    ]);
  };
  useEffect(() => {
  localStorage.setItem(
    "wonderplay-purchases",
    JSON.stringify(purchasedItems)
  );
  }, [purchasedItems]);

  return (
    <div className="coin-shop-page">

      <div className="shop-header">
        <span className="shop-icon">🛍️</span>
        <h1>WonderPlay Coin Shop</h1>
        <p>Spend your coins on magical collectibles!</p>

        <div className="coin-balance">
          🪙 Your Balance: <strong>{coins} Coins</strong>
        </div>
      </div>

      <div className="shop-grid">
        {items.map((item) => {
          const purchased = purchasedItems.includes(item.id);

          return (
            <div className="shop-card" key={item.id}>

              <div className="shop-item-emoji">
                {item.emoji}
              </div>

              <h2>{item.name}</h2>

              <p>{item.description}</p>

              <div className="shop-price">
                🪙 {item.price} Coins
              </div>

              <button
                className={`buy-button ${
                  purchased ? "purchased" : ""
                }`}
                onClick={() => buyItem(item)}
                disabled={purchased}
              >
                {purchased ? "✓ Purchased" : "Buy Now"}
              </button>

            </div>
          );
        })}
      </div>

      <div className="collection-section">
        <h2>🎒 My Collection</h2>

        {purchasedItems.length === 0 ? (
          <p>You haven't purchased anything yet. Start shopping!</p>
        ) : (
          <div className="collection-items">
            {items
              .filter((item) => purchasedItems.includes(item.id))
              .map((item) => (
                <div className="collection-item" key={item.id}>
                  <span>{item.emoji}</span>
                  <strong>{item.name}</strong>
                </div>
              ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default CoinShop;
