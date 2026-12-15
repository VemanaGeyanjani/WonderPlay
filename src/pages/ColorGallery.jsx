
import { Trash2, Image } from "lucide-react";
import "./ColorGallery.css";

function ColorGallery({ artworks = [], onDelete }) {
  return (
    <section className="color-gallery-section">
      <div className="color-gallery-heading">
        <div>
          <span>YOUR CREATIVE COLLECTION</span>
          <h2>My Art Gallery 🖼️</h2>
          <p>All your beautiful creations in one place!</p>
        </div>

        <div className="gallery-count">
          <Image size={18} />
          {artworks.length} Artworks
        </div>
      </div>

      {artworks.length === 0 ? (
        <div className="gallery-empty">
          <span>🎨</span>
          <h3>Your gallery is empty!</h3>
          <p>Create and save your first artwork to see it here.</p>
        </div>
      ) : (
        <div className="color-gallery-grid">
          {artworks.map((artwork) => (
            <div className="color-gallery-card" key={artwork.id}>
              <img
                src={artwork.image}
                alt={artwork.name}
              />

              <div className="color-gallery-card-info">
                <h3>{artwork.name}</h3>

                <button
                  type="button"
                  onClick={() => onDelete(artwork.id)}
                  aria-label={`Delete ${artwork.name}`}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ColorGallery;
