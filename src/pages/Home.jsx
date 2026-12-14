
import {
  ArrowUpRight,
  Sparkles,
  Globe2,
  PawPrint,
  Palette,
  Heart,
  Gift
} from "lucide-react";

import { Link } from "react-router-dom";

const worlds = [
  {
    title: "WonderWorld",
    subtitle: "Explore a magical little island",
    emoji: "🏝️",
    icon: Globe2,
    color: "world-card",
    tag: "EXPLORE",
    path: "/wonderworld"
  },
  {
    title: "PetVerse",
    subtitle: "Meet your adorable new friend",
    emoji: "🐻",
    icon: PawPrint,
    color: "pet-card",
    tag: "PLAY",
    path: "/petverse"
  },
  {
    title: "ColorQuest",
    subtitle: "Mix colors and complete challenges",
    emoji: "🎨",
    icon: Palette,
    color: "color-card",
    tag: "CREATE",
    path: "/colorquest"
  }
];

function Home({ coins, onClaimReward, claimed }) {
  return (
    <main className="home-page">

      {/* WELCOME BANNER */}

      <section className="welcome-banner">
        <div className="welcome-content">

          <span className="eyebrow">
            <Sparkles size={15} />
            YOUR LITTLE DIGITAL UNIVERSE
          </span>

          <h1>
            Hey, Explorer! <span>👋</span>
          </h1>

          <p>
            A little imagination goes a long way.
            What adventure shall we go on today?
          </p>

          <a href="#worlds" className="primary-button">
            Explore your universe
            <ArrowUpRight size={18} />
          </a>

        </div>

        <div className="welcome-art">
          <div className="sun">☀️</div>
          <div className="cloud cloud-one">☁️</div>
          <div className="cloud cloud-two">☁️</div>
          <div className="planet">🪐</div>
          <div className="island">🏝️</div>
          <span className="floating-star star-one">✦</span>
          <span className="floating-star star-two">✧</span>
        </div>
      </section>

      {/* STATISTICS */}

      <section className="stats-row">

        <div className="stat-card">
          <span className="stat-icon">🪙</span>
          <div>
            <h3>{coins}</h3>
            <p>Total coins</p>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon">⭐</span>
          <div>
            <h3>0</h3>
            <p>Stars collected</p>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🎮</span>
          <div>
            <h3>1</h3>
            <p>Day exploring</p>
          </div>
        </div>

      </section>

      {/* WORLDS SECTION */}

      <section className="worlds-section" id="worlds">

        <div className="section-heading">
          <div>
            <span className="section-label">
              YOUR ADVENTURES
            </span>
            <h2>Choose your world ✨</h2>
          </div>

          <span className="section-note">
            3 worlds to discover
          </span>
        </div>

        <div className="world-grid">

          {worlds.map((world) => {
            const Icon = world.icon;

            return (
              <article
                className={`world-card ${world.color}`}
                key={world.title}
              >

                <div className="world-top">

                  <span className="world-tag">
                    <Icon size={13} />
                    {world.tag}
                  </span>

                  <ArrowUpRight size={20} />

                </div>

                <div className="world-illustration">
                  {world.emoji}
                </div>

                <div className="world-info">

                  <h3>{world.title}</h3>

                  <p>{world.subtitle}</p>

                  <Link
                    to={world.path}
                    className="world-button"
                  >
                    Enter world
                    <ArrowUpRight size={16} />
                  </Link>

                </div>

              </article>
            );
          })}

        </div>

      </section>

      {/* BOTTOM SECTIONS */}

      <section className="bottom-grid">

        {/* DAILY CHALLENGE */}

        <div className="challenge-card">

          <div className="challenge-icon">
            🎁
          </div>

          <span className="section-label">
            DAILY CHALLENGE
          </span>

          <h2>A little creativity!</h2>

          <p>
            Explore your universe and get ready
            for a brand-new adventure.
          </p>

          <button
            className="challenge-button"
            onClick={onClaimReward}
            disabled={claimed}
          >
            {claimed
              ? "Reward collected ✓"
              : "Collect 20 coins"}

            <Gift size={17} />

          </button>

        </div>

        {/* CREATIVE CORNER */}

        <div className="creation-card">

          <div className="creation-heading">

            <div>
              <span className="section-label">
                YOUR CREATIVE CORNER
              </span>

              <h2>Recent creations</h2>
            </div>

            <Palette size={23} />

          </div>

          <div className="empty-creation">

            <span>🖍️</span>

            <h3>Your gallery awaits!</h3>

            <p>
              Create something wonderful in Pixel Studio.
            </p>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="home-footer">

        Made with
        <Heart size={14} fill="currentColor" />
        and imagination

        <span>WonderPlay © 2026</span>

      </footer>

    </main>
  );
}

export default Home;

