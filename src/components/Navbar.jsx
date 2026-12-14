

import {
  Home,
  Globe2,
  PawPrint,
  Palette,
  Brush,
  Trophy,
  Coins,
  Star,
  ShoppingBag
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  { label: "Home", icon: Home, path: "/" },
  { label: "WonderWorld", icon: Globe2, path: "/wonderworld" },
  { label: "PetVerse", icon: PawPrint, path: "/petverse" },
  { label: "ColorQuest", icon: Palette, path: "/colorquest" },
  { label: "Pixel Studio", icon: Brush, path: "/pixelstudio" },
  { label: "Achievements", icon: Trophy, path: "/achievements" },
  { label: "Shop", icon: ShoppingBag, path: "/shop" }
];

function Navbar({ coins, stars }) {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        <span className="brand-icon">🌈</span>
        <span>WonderPlay<span className="brand-dot">.</span></span>
      </NavLink>

      <nav className="nav-links">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.label}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="nav-rewards">
        <div className="reward-pill coin-pill">
          <Coins size={17} />
          <span>{coins}</span>
        </div>

        <div className="reward-pill star-pill">
          <Star size={17} />
          <span>{stars}</span>
        </div>

        <div className="profile-avatar">🧑‍🚀</div>
      </div>
    </header>
  );
}

export default Navbar;

