
import { useRef, useState, useEffect } from "react";

import {
  Palette,
  Eraser,
  Trash2,
  Download,
  Save
} from "lucide-react";

import "./ColorQuest.css";
import ColorGallery from "./ColorGallery";

// ========================================
// COLOR PALETTE
// ========================================

const colors = [
  "#ff6b81",
  "#ff9f43",
  "#feca57",
  "#1dd1a1",
  "#48dbfb",
  "#5f27cd",
  "#ff9ff3",
  "#576574",
  "#000000"
];

const INK = "#38313d";
const PINK = "#f2a5b5";

// ========================================
// DRAWING HELPERS
// Every shape gets its own path.
// ========================================

const path = (ctx, drawShape, color = INK, width = 3.5) => {
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  drawShape();
  ctx.stroke();
};

const ellipse = (ctx, x, y, rx, ry, rotation = 0) => {
  path(ctx, () => {
    ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  });
};

const circle = (ctx, x, y, radius, color = INK, width = 3.5) => {
  path(ctx, () => {
    ctx.arc(x, y, radius, 0, Math.PI * 2);
  }, color, width);
};

const filledCircle = (ctx, x, y, radius, color) => {
  ctx.beginPath();
  ctx.fillStyle = color;
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
};

const line = (ctx, x1, y1, x2, y2, color = INK, width = 3) => {
  path(ctx, () => {
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
  }, color, width);
};

// ========================================
// CANVAS PREPARATION
// ========================================

const prepareTemplate = (ctx) => {
  ctx.clearRect(0, 0, 700, 450);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 700, 450);

  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
};

// ========================================
// BUNNY TEMPLATE
// ========================================

const drawBunnyTemplate = (ctx) => {
  prepareTemplate(ctx);

  // Outer ears
  path(ctx, () => {
    ctx.moveTo(292, 145);
    ctx.bezierCurveTo(265, 105, 245, 28, 285, 24);
    ctx.bezierCurveTo(325, 20, 325, 95, 326, 145);
    ctx.closePath();
  });

  path(ctx, () => {
    ctx.moveTo(374, 145);
    ctx.bezierCurveTo(378, 90, 380, 20, 418, 25);
    ctx.bezierCurveTo(455, 30, 430, 105, 408, 145);
    ctx.closePath();
  });

  // Inner ears
  path(ctx, () => {
    ctx.moveTo(292, 112);
    ctx.quadraticCurveTo(278, 55, 288, 43);
    ctx.quadraticCurveTo(312, 65, 313, 120);
  }, PINK, 3);

  path(ctx, () => {
    ctx.moveTo(390, 120);
    ctx.quadraticCurveTo(395, 60, 414, 44);
    ctx.quadraticCurveTo(425, 70, 401, 112);
  }, PINK, 3);

  // Head
  ellipse(ctx, 350, 210, 108, 88);

  // Face patches
  ellipse(ctx, 315, 237, 23, 14);
  ellipse(ctx, 385, 237, 23, 14);

  // Eyes
  filledCircle(ctx, 316, 198, 7, INK);
  filledCircle(ctx, 384, 198, 7, INK);

  // Eye highlights
  filledCircle(ctx, 318, 195, 2.5, "#ffffff");
  filledCircle(ctx, 386, 195, 2.5, "#ffffff");

  // Nose
  path(ctx, () => {
    ctx.moveTo(341, 222);
    ctx.quadraticCurveTo(350, 213, 359, 222);
    ctx.lineTo(350, 232);
    ctx.closePath();
  });

  // Mouth
  path(ctx, () => {
    ctx.moveTo(350, 232);
    ctx.lineTo(350, 245);
    ctx.quadraticCurveTo(330, 261, 320, 246);
  });

  path(ctx, () => {
    ctx.moveTo(350, 245);
    ctx.quadraticCurveTo(370, 261, 380, 246);
  });

  // Cheeks
  ellipse(ctx, 286, 235, 13, 8, -0.2);
  ellipse(ctx, 414, 235, 13, 8, 0.2);

  // Whiskers
  line(ctx, 270, 230, 230, 218);
  line(ctx, 270, 243, 228, 248);
  line(ctx, 430, 230, 470, 218);
  line(ctx, 430, 243, 472, 248);

  // Body
  ellipse(ctx, 350, 355, 85, 75);

  // Belly
  ellipse(ctx, 350, 360, 45, 48, 0);

  // Arms
  path(ctx, () => {
    ctx.moveTo(280, 312);
    ctx.quadraticCurveTo(235, 325, 270, 365);
  });

  path(ctx, () => {
    ctx.moveTo(420, 312);
    ctx.quadraticCurveTo(465, 325, 430, 365);
  });

  // Feet
  ellipse(ctx, 290, 416, 43, 18, -0.1);
  ellipse(ctx, 410, 416, 43, 18, 0.1);

  // Foot details
  line(ctx, 282, 410, 282, 420, PINK, 2.5);
  line(ctx, 298, 410, 298, 420, PINK, 2.5);
  line(ctx, 402, 410, 402, 420, PINK, 2.5);
  line(ctx, 418, 410, 418, 420, PINK, 2.5);

  // Tail
  circle(ctx, 445, 355, 19);

  // Decorative forehead flower
  circle(ctx, 350, 160, 7, PINK, 2.5);
  circle(ctx, 340, 160, 6, PINK, 2.5);
  circle(ctx, 360, 160, 6, PINK, 2.5);
  circle(ctx, 350, 150, 6, PINK, 2.5);
  circle(ctx, 350, 170, 6, PINK, 2.5);

  filledCircle(ctx, 350, 160, 3, "#f2a5b5");

  // Small decorative stars
  circle(ctx, 180, 130, 7, "#e6b85c", 2);
  circle(ctx, 520, 130, 7, "#e6b85c", 2);
};

// ========================================
// BUTTERFLY TEMPLATE
// ========================================

const drawButterflyTemplate = (ctx) => {
  prepareTemplate(ctx);

  // Left upper wing
  path(ctx, () => {
    ctx.moveTo(337, 195);
    ctx.bezierCurveTo(285, 100, 190, 65, 155, 130);
    ctx.bezierCurveTo(120, 195, 205, 260, 335, 245);
    ctx.closePath();
  });

  // Right upper wing
  path(ctx, () => {
    ctx.moveTo(363, 195);
    ctx.bezierCurveTo(415, 100, 510, 65, 545, 130);
    ctx.bezierCurveTo(580, 195, 495, 260, 365, 245);
    ctx.closePath();
  });

  // Left lower wing
  path(ctx, () => {
    ctx.moveTo(333, 235);
    ctx.bezierCurveTo(270, 220, 185, 265, 205, 350);
    ctx.bezierCurveTo(220, 415, 295, 395, 340, 275);
    ctx.closePath();
  });

  // Right lower wing
  path(ctx, () => {
    ctx.moveTo(367, 235);
    ctx.bezierCurveTo(430, 220, 515, 265, 495, 350);
    ctx.bezierCurveTo(480, 415, 405, 395, 360, 275);
    ctx.closePath();
  });

  // Upper wing decorative circles
  circle(ctx, 220, 150, 29, "#e6a5c6", 3);
  circle(ctx, 220, 150, 15, "#e6a5c6", 2.5);
  circle(ctx, 480, 150, 29, "#e6a5c6", 3);
  circle(ctx, 480, 150, 15, "#e6a5c6", 2.5);

  circle(ctx, 285, 205, 15, "#e6a5c6", 2.5);
  circle(ctx, 415, 205, 15, "#e6a5c6", 2.5);

  // Lower wing patterns
  circle(ctx, 260, 325, 22, "#e6a5c6", 2.5);
  circle(ctx, 260, 325, 10, "#e6a5c6", 2);
  circle(ctx, 440, 325, 22, "#e6a5c6", 2.5);
  circle(ctx, 440, 325, 10, "#e6a5c6", 2);

  // Small wing spots
  [
    [185, 205], [205, 230], [235, 250],
    [515, 205], [495, 230], [465, 250]
  ].forEach(([x, y]) => circle(ctx, x, y, 5, INK, 2));

  // Butterfly body
  ellipse(ctx, 350, 250, 17, 78);

  // Body stripes
  path(ctx, () => {
    ctx.moveTo(335, 220);
    ctx.quadraticCurveTo(350, 230, 365, 220);
  }, "#d29ab9", 2);

  path(ctx, () => {
    ctx.moveTo(334, 245);
    ctx.quadraticCurveTo(350, 255, 366, 245);
  }, "#d29ab9", 2);

  path(ctx, () => {
    ctx.moveTo(335, 270);
    ctx.quadraticCurveTo(350, 280, 365, 270);
  }, "#d29ab9", 2);

  // Head
  circle(ctx, 350, 158, 22);

  // Eyes
  filledCircle(ctx, 342, 155, 3.5, INK);
  filledCircle(ctx, 358, 155, 3.5, INK);

  // Smile
  path(ctx, () => {
    ctx.arc(350, 160, 9, 0.2, Math.PI - 0.2);
  });

  // Antennae
  path(ctx, () => {
    ctx.moveTo(342, 140);
    ctx.quadraticCurveTo(300, 75, 280, 88);
  });

  path(ctx, () => {
    ctx.moveTo(358, 140);
    ctx.quadraticCurveTo(400, 75, 420, 88);
  });

  circle(ctx, 280, 88, 6);
  circle(ctx, 420, 88, 6);

  // Decorative sparkles
  line(ctx, 105, 125, 105, 155, "#e6b85c", 3);
  line(ctx, 90, 140, 120, 140, "#e6b85c", 3);
  line(ctx, 595, 125, 595, 155, "#e6b85c", 3);
  line(ctx, 580, 140, 610, 140, "#e6b85c", 3);

  circle(ctx, 350, 55, 7, "#e6b85c", 2);
};

// ========================================
// FLOWER TEMPLATE
// ========================================

const drawFlowerTemplate = (ctx) => {
  prepareTemplate(ctx);

  const centerX = 350;
  const centerY = 170;

  // Outer petals
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI * 2 * i) / 8;

    const x = centerX + Math.cos(angle) * 66;
    const y = centerY + Math.sin(angle) * 66;

    ellipse(ctx, x, y, 37, 56, angle);
  }

  // Inner petal details
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI * 2 * i) / 8;

    const x = centerX + Math.cos(angle) * 68;
    const y = centerY + Math.sin(angle) * 68;

    circle(ctx, x, y, 8, "#e6a5c6", 2);
  }

  // Flower center
  circle(ctx, centerX, centerY, 43);
  circle(ctx, centerX, centerY, 32, "#e6b85c", 2.5);

  // Center dots
  for (let i = 0; i < 12; i++) {
    const angle = (Math.PI * 2 * i) / 12;

    const x = centerX + Math.cos(angle) * 19;
    const y = centerY + Math.sin(angle) * 19;

    filledCircle(ctx, x, y, 3, "#e6b85c");
  }

  // Stem
  path(ctx, () => {
    ctx.moveTo(350, 250);
    ctx.bezierCurveTo(335, 305, 370, 355, 350, 430);
  }, "#398b61", 4);

  // Stem second side
  path(ctx, () => {
    ctx.moveTo(365, 255);
    ctx.bezierCurveTo(350, 315, 385, 365, 365, 425);
  }, "#398b61", 3);

  // Left leaf
  path(ctx, () => {
    ctx.moveTo(352, 345);
    ctx.bezierCurveTo(300, 280, 235, 300, 260, 355);
    ctx.bezierCurveTo(285, 395, 330, 375, 352, 345);
    ctx.closePath();
  }, "#398b61", 3.5);

  // Left leaf vein
  path(ctx, () => {
    ctx.moveTo(270, 325);
    ctx.quadraticCurveTo(310, 345, 352, 345);
  }, "#398b61", 2.5);

  // Left leaf details
  line(ctx, 295, 325, 310, 340, "#398b61", 2);
  line(ctx, 280, 345, 310, 355, "#398b61", 2);

  // Right leaf
  path(ctx, () => {
    ctx.moveTo(365, 385);
    ctx.bezierCurveTo(420, 315, 485, 340, 455, 390);
    ctx.bezierCurveTo(425, 420, 390, 405, 365, 385);
    ctx.closePath();
  }, "#398b61", 3.5);

  // Right leaf vein
  path(ctx, () => {
    ctx.moveTo(375, 385);
    ctx.quadraticCurveTo(410, 365, 450, 365);
  }, "#398b61", 2.5);

  line(ctx, 405, 370, 420, 385, "#398b61", 2);
  line(ctx, 425, 365, 438, 378, "#398b61", 2);

  // Decorative butterflies
  circle(ctx, 165, 125, 10, "#e6a5c6", 2.5);
  circle(ctx, 185, 125, 10, "#e6a5c6", 2.5);
  line(ctx, 175, 125, 175, 140, "#e6a5c6", 2);

  // Sparkles
  line(ctx, 520, 115, 520, 145, "#e6b85c", 3);
  line(ctx, 505, 130, 535, 130, "#e6b85c", 3);

  circle(ctx, 540, 205, 6, "#e6b85c", 2);
  circle(ctx, 150, 235, 6, "#e6b85c", 2);
};

// ========================================
// KITTEN TEMPLATE
// ========================================

const drawKittenTemplate = (ctx) => {
  prepareTemplate(ctx);

  // Left ear
  path(ctx, () => {
    ctx.moveTo(265, 150);
    ctx.lineTo(245, 55);
    ctx.quadraticCurveTo(290, 68, 325, 125);
    ctx.closePath();
  });

  // Right ear
  path(ctx, () => {
    ctx.moveTo(375, 125);
    ctx.quadraticCurveTo(410, 68, 455, 55);
    ctx.lineTo(435, 150);
    ctx.closePath();
  });

  // Inner ears
  path(ctx, () => {
    ctx.moveTo(275, 115);
    ctx.lineTo(263, 77);
    ctx.lineTo(304, 125);
  }, PINK, 3);

  path(ctx, () => {
    ctx.moveTo(395, 125);
    ctx.lineTo(437, 77);
    ctx.lineTo(425, 115);
  }, PINK, 3);

  // Head
  ellipse(ctx, 350, 205, 108, 93);

  // Body
  ellipse(ctx, 350, 350, 105, 77);

  // Chest patch
  ellipse(ctx, 350, 355, 48, 47, 0);

  // Tail
  path(ctx, () => {
    ctx.moveTo(440, 350);
    ctx.bezierCurveTo(520, 365, 550, 295, 510, 270);
    ctx.bezierCurveTo(480, 245, 455, 280, 480, 300);
  });

  // Paws
  ellipse(ctx, 285, 408, 43, 19);
  ellipse(ctx, 415, 408, 43, 19);

  // Eyes
  filledCircle(ctx, 315, 195, 9, INK);
  filledCircle(ctx, 385, 195, 9, INK);

  // Eye highlights
  filledCircle(ctx, 318, 191, 3, "#ffffff");
  filledCircle(ctx, 388, 191, 3, "#ffffff");

  // Eyebrows
  path(ctx, () => {
    ctx.moveTo(300, 178);
    ctx.quadraticCurveTo(315, 170, 328, 178);
  });

  path(ctx, () => {
    ctx.moveTo(372, 178);
    ctx.quadraticCurveTo(385, 170, 400, 178);
  });

  // Nose
  path(ctx, () => {
    ctx.moveTo(340, 225);
    ctx.quadraticCurveTo(350, 216, 360, 225);
    ctx.lineTo(350, 235);
    ctx.closePath();
  });

  // Mouth
  path(ctx, () => {
    ctx.moveTo(350, 235);
    ctx.lineTo(350, 248);
    ctx.quadraticCurveTo(330, 263, 318, 248);
  });

  path(ctx, () => {
    ctx.moveTo(350, 248);
    ctx.quadraticCurveTo(370, 263, 382, 248);
  });

  // Cheeks
  ellipse(ctx, 286, 240, 14, 8, -0.2);
  ellipse(ctx, 414, 240, 14, 8, 0.2);

  // Whiskers
  line(ctx, 270, 230, 220, 215);
  line(ctx, 270, 245, 218, 250);
  line(ctx, 430, 230, 480, 215);
  line(ctx, 430, 245, 482, 250);

  // Forehead markings
  path(ctx, () => {
    ctx.moveTo(335, 135);
    ctx.quadraticCurveTo(350, 150, 365, 135);
  }, "#e6a5c6", 2.5);

  path(ctx, () => {
    ctx.moveTo(340, 145);
    ctx.quadraticCurveTo(350, 155, 360, 145);
  }, "#e6a5c6", 2.5);

  // Chest decoration
  circle(ctx, 350, 335, 8, PINK, 2.5);
  circle(ctx, 338, 335, 6, PINK, 2);
  circle(ctx, 362, 335, 6, PINK, 2);

  // Paw details
  line(ctx, 276, 400, 276, 411, PINK, 2.5);
  line(ctx, 294, 400, 294, 411, PINK, 2.5);
  line(ctx, 406, 400, 406, 411, PINK, 2.5);
  line(ctx, 424, 400, 424, 411, PINK, 2.5);

  // Little collar
  path(ctx, () => {
    ctx.moveTo(292, 295);
    ctx.quadraticCurveTo(350, 325, 408, 295);
  }, "#e6a5c6", 3);

  // Collar bell
  circle(ctx, 350, 315, 9, "#e6b85c", 2.5);
};

// ========================================
// MAIN COLORQUEST COMPONENT
// ========================================

function ColorQuest() {
  const canvasRef = useRef(null);

  const [selectedColor, setSelectedColor] = useState("#ff6b81");
  const [brushSize, setBrushSize] = useState(8);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isErasing, setIsErasing] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("bunny");
  const [artworkName, setArtworkName] = useState("");

  const drawSelectedTemplate = (context) => {
    if (selectedTemplate === "bunny") {
      drawBunnyTemplate(context);
    } else if (selectedTemplate === "butterfly") {
      drawButterflyTemplate(context);
    } else if (selectedTemplate === "flower") {
      drawFlowerTemplate(context);
    } else if (selectedTemplate === "kitten") {
      drawKittenTemplate(context);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    drawSelectedTemplate(context);
  }, [selectedTemplate]);

  // ========================================
  // DRAWING FUNCTIONS
  // ========================================

  const getPosition = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  const startDrawing = (event) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.setPointerCapture(event.pointerId);

    const context = canvas.getContext("2d");
    const position = getPosition(event);

    context.beginPath();
    context.moveTo(position.x, position.y);

    context.strokeStyle = isErasing ? "#ffffff" : selectedColor;
    context.lineWidth = brushSize;
    context.lineCap = "round";
    context.lineJoin = "round";

    setIsDrawing(true);
  };

  const draw = (event) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const position = getPosition(event);

    context.lineTo(position.x, position.y);
    context.stroke();
  };

  const stopDrawing = (event) => {
    if (event && canvasRef.current?.hasPointerCapture(event.pointerId)) {
      canvasRef.current.releasePointerCapture(event.pointerId);
    }

    setIsDrawing(false);
  };

  // ========================================
  // CLEAR CANVAS
  // ========================================

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    drawSelectedTemplate(canvas.getContext("2d"));
  };

  // ========================================
  // DOWNLOAD ARTWORK
  // ========================================

  const downloadArtwork = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `colorquest-${selectedTemplate}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // ========================================
  // SAVE ARTWORK
  // ========================================

  const saveArtwork = () => {
  const name = artworkName.trim();

  if (!name) {
    alert("Please enter a name for your artwork!");
    return;
  }

  const canvas = canvasRef.current;
  if (!canvas) return;

  const image = canvas.toDataURL("image/jpeg", 0.8);

  const newArtwork = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name,
    template: selectedTemplate,
    image,
    createdAt: new Date().toLocaleDateString()
  };

  try {
    const saved = JSON.parse(
      localStorage.getItem("colorquest-gallery") || "[]"
    );

    localStorage.setItem(
      "colorquest-gallery",
      JSON.stringify([newArtwork, ...saved])
    );

    // Refresh the gallery immediately
    window.dispatchEvent(new Event("colorquest-gallery-updated"));

    setArtworkName("");
    alert("Your artwork has been saved! 🎨");
  } catch (error) {
    console.error("Unable to save artwork:", error);
    alert("Gallery storage is full. Please delete some saved artwork.");
  }
};

  // ========================================
  // JSX
  // ========================================

  return (
    <div className="colorquest-page">

      <header className="colorquest-header">
        <span className="colorquest-label">
          WELCOME TO YOUR CREATIVE WORLD
        </span>

        <h1>ColorQuest 🎨</h1>

        <p>
          Pick your colors, unleash your imagination and create something beautiful!
        </p>
      </header>

      <section className="colorquest-workspace">

        {/* COLOR TOOLBAR */}

        <div className="colorquest-toolbar">

          <div className="colorquest-tool-heading">
            <Palette size={22} />
            <h2>Your Color Palette</h2>
          </div>

          <div className="colorquest-colors">
            {colors.map((color) => (
              <button
                key={color}
                type="button"
                className={`colorquest-color ${
                  selectedColor === color && !isErasing
                    ? "selected-color"
                    : ""
                }`}
                style={{ backgroundColor: color }}
                onClick={() => {
                  setSelectedColor(color);
                  setIsErasing(false);
                }}
                aria-label={`Select ${color}`}
              />
            ))}
          </div>

          <div className="colorquest-brush">
            <label htmlFor="brush-size">
              Brush Size: {brushSize}px
            </label>

            <input
              id="brush-size"
              type="range"
              min="2"
              max="30"
              value={brushSize}
              onChange={(event) =>
                setBrushSize(Number(event.target.value))
              }
            />
          </div>

          <div className="colorquest-actions">

            <button
              type="button"
              className={`colorquest-action ${
                isErasing ? "active-tool" : ""
              }`}
              onClick={() => setIsErasing(!isErasing)}
            >
              <Eraser size={18} />
              Eraser
            </button>

            <button
              type="button"
              className="colorquest-action clear-action"
              onClick={clearCanvas}
            >
              <Trash2 size={18} />
              Clear
            </button>

          </div>
        </div>

        {/* TEMPLATE SELECTOR */}

        <div className="colorquest-template-selector">
          <h2>Choose Your Coloring Page ✨</h2>

          <button
            type="button"
            className={selectedTemplate === "bunny" ? "active-template" : ""}
            onClick={() => setSelectedTemplate("bunny")}
          >
            🐰 Bunny
          </button>

          <button
            type="button"
            className={selectedTemplate === "butterfly" ? "active-template" : ""}
            onClick={() => setSelectedTemplate("butterfly")}
          >
            🦋 Butterfly
          </button>

          <button
            type="button"
            className={selectedTemplate === "flower" ? "active-template" : ""}
            onClick={() => setSelectedTemplate("flower")}
          >
            🌸 Flower
          </button>

          <button
            type="button"
            className={selectedTemplate === "kitten" ? "active-template" : ""}
            onClick={() => setSelectedTemplate("kitten")}
          >
            🐱 Kitten
          </button>
        </div>

        {/* DRAWING CANVAS */}

        <div className="colorquest-canvas-area">
          <h2>My Art Canvas ✨</h2>

          <canvas
            ref={canvasRef}
            width={700}
            height={450}
            className="colorquest-canvas"
            onPointerDown={startDrawing}
            onPointerMove={draw}
            onPointerUp={stopDrawing}
            onPointerCancel={stopDrawing}
            onPointerLeave={stopDrawing}
          />

          <p>
            Draw with your mouse or touch the canvas to start creating!
          </p>

          {/* SAVE AND DOWNLOAD */}

          <div className="colorquest-save-actions">

            <input
              type="text"
              value={artworkName}
              onChange={(event) =>
                setArtworkName(event.target.value)
              }
              placeholder="Give your artwork a name..."
              maxLength={40}
            />

            <button type="button" onClick={saveArtwork}>
              <Save size={18} />
              Save Artwork
            </button>

            <button type="button" onClick={downloadArtwork}>
              <Download size={18} />
              Download Artwork
            </button>

          </div>
        </div>

      </section>
      <ColorGallery />
    </div>
  );
}

export default ColorQuest;
