
import { useRef, useMemo, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import { Shape } from "three";

// ========================================
// 🌳 TREE COMPONENT
// ========================================

function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.12, 0.17, 1.1, 8]} />
        <meshStandardMaterial color="#98613D" />
      </mesh>

      <mesh position={[0, 1.3, 0]}>
        <coneGeometry args={[0.75, 1.5, 8]} />
        <meshStandardMaterial color="#55B878" />
      </mesh>

      <mesh position={[0, 1.85, 0]}>
        <coneGeometry args={[0.55, 1.2, 8]} />
        <meshStandardMaterial color="#83D58C" />
      </mesh>
    </group>
  );
}

// ========================================
// 🏠 HOUSE COMPONENT
// ========================================

function House({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[1.2, 1.1, 1]} />
        <meshStandardMaterial color="#FFE0A6" />
      </mesh>

      <mesh position={[0, 1.3, 0]}>
        <coneGeometry args={[0.9, 0.85, 4]} />
        <meshStandardMaterial color="#EF829B" />
      </mesh>

      <mesh position={[0, 0.35, 0.51]}>
        <boxGeometry args={[0.28, 0.6, 0.06]} />
        <meshStandardMaterial color="#98613D" />
      </mesh>

      <mesh position={[0.36, 0.7, 0.52]}>
        <boxGeometry args={[0.23, 0.23, 0.05]} />
        <meshStandardMaterial color="#80D8F4" />
      </mesh>
    </group>
  );
}

// ========================================
// ☁️ ANIMATED CLOUD
// ========================================

function Cloud({ position, scale = 1, speed = 0.3 }) {
  const cloudRef = useRef();

  useFrame((state, delta) => {
    if (!cloudRef.current) return;

    cloudRef.current.position.x += delta * speed;

    if (cloudRef.current.position.x > 7) {
      cloudRef.current.position.x = -7;
    }

    cloudRef.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime) * 0.08;
  });

  return (
    <group ref={cloudRef} position={position} scale={scale}>
      <mesh position={[-0.4, 0, 0]}>
        <sphereGeometry args={[0.45, 16, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[0.45, 0, 0]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>
    </group>
  );
}

// ========================================
// 🌊 ANIMATED WATERFALL
// ========================================

function Waterfall() {
  const waterRef = useRef();
  const streakRef = useRef();

  useFrame((state) => {
    if (waterRef.current) {
      waterRef.current.material.opacity =
        0.65 +
        Math.sin(state.clock.elapsedTime * 3) * 0.12;
    }

    if (streakRef.current) {
      streakRef.current.position.y =
        -1.15 +
        Math.sin(state.clock.elapsedTime * 2) * 0.08;
    }
  });

  return (
    <group position={[0.4, -1.1, 2.48]}>
      <mesh ref={waterRef}>
        <boxGeometry args={[0.8, 1.8, 0.08]} />
        <meshStandardMaterial
          color="#54D9F5"
          transparent
          opacity={0.7}
          roughness={0.2}
        />
      </mesh>

      <group ref={streakRef}>
        {[-0.25, 0, 0.25].map((x, index) => (
          <mesh key={index} position={[x, 0, 0.06]}>
            <boxGeometry args={[0.035, 1.6, 0.02]} />
            <meshBasicMaterial
              color="#D9FAFF"
              transparent
              opacity={0.7}
            />
          </mesh>
        ))}
      </group>

      <mesh
        position={[0, -1, 0.05]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[0.65, 32]} />
        <meshStandardMaterial
          color="#62D9F5"
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}

// ========================================
// ⭐ COLLECTIBLE STAR
// ========================================

function CollectibleStar({ onCollect }) {
  const starRef = useRef();
  const burstRef = useRef();

  const progress = useRef(0);
  const completed = useRef(false);

  const [collecting, setCollecting] = useState(false);

  const starShape = useMemo(() => {
    const shape = new Shape();

    const outerRadius = 0.5;
    const innerRadius = 0.23;

    for (let i = 0; i < 10; i++) {
      const angle = Math.PI / 2 - (i * Math.PI / 5);

      const radius =
        i % 2 === 0 ? outerRadius : innerRadius;

      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      if (i === 0) {
        shape.moveTo(x, y);
      } else {
        shape.lineTo(x, y);
      }
    }

    shape.closePath();
    return shape;
  }, []);

  useFrame((state, delta) => {
    if (starRef.current) {
      if (!collecting) {
        starRef.current.rotation.y += delta * 1.5;

        starRef.current.position.y =
          2.5 +
          Math.sin(state.clock.elapsedTime * 2) * 0.2;
      } else {
        progress.current += delta;

        const scale = Math.max(
          0,
          1 - progress.current / 0.6
        );

        starRef.current.scale.setScalar(scale);

        if (progress.current >= 0.6 && !completed.current) {
          completed.current = true;
          onCollect();
        }
      }
    }

    if (burstRef.current && collecting) {
      const time = progress.current;

      burstRef.current.children.forEach((particle, index) => {
        const angle = (index / 12) * Math.PI * 2;

        particle.position.x = Math.cos(angle) * time * 2;
        particle.position.y = Math.sin(angle) * time * 2;
        particle.position.z = Math.sin(angle * 2) * time;

        particle.scale.setScalar(
          Math.max(0, 1 - time * 1.5)
        );
      });
    }
  });

  return (
    <group>
      <mesh
        ref={starRef}
        position={[0, 2.5, 0]}
        onClick={(event) => {
          event.stopPropagation();

          if (!collecting) {
            progress.current = 0;
            setCollecting(true);
          }
        }}
      >
        <extrudeGeometry
          args={[
            starShape,
            {
              depth: 0.12,
              bevelEnabled: true,
              bevelSegments: 3,
              bevelSize: 0.035,
              bevelThickness: 0.04
            }
          ]}
        />

        <meshStandardMaterial
          color="#FFD700"
          emissive="#FFB900"
          emissiveIntensity={1.2}
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>

      {collecting && (
        <group ref={burstRef} position={[0, 2.5, 0]}>
          {Array.from({ length: 12 }).map((_, index) => (
            <mesh key={index}>
              <sphereGeometry args={[0.055, 8, 8]} />
              <meshBasicMaterial color="#FFE66D" />
            </mesh>
          ))}
        </group>
      )}

      {!collecting && (
        <pointLight
          position={[0, 2.5, 0]}
          color="#FFD700"
          intensity={1.5}
          distance={3}
        />
      )}
    </group>
  );
}

// ========================================
// 🎁 TREASURE CHEST
// ========================================

function TreasureChest({ position, opened, nearby }) {
  const lidRef = useRef();

  useFrame((state, delta) => {
    if (lidRef.current) {
      const targetRotation = opened ? -1.35 : 0;

      lidRef.current.rotation.x +=
        (targetRotation - lidRef.current.rotation.x) *
        Math.min(delta * 4, 1);
    }
  });

  return (
    <group position={position}>
      {/* Chest base */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.85, 0.4, 0.6]} />
        <meshStandardMaterial
          color="#9B572D"
          roughness={0.65}
        />
      </mesh>

      {/* Golden front strip */}
      <mesh position={[0, 0.2, 0.31]}>
        <boxGeometry args={[0.12, 0.4, 0.025]} />
        <meshStandardMaterial
          color="#FFD447"
          metalness={0.7}
        />
      </mesh>

      {/* Chest lid pivot */}
      <group ref={lidRef} position={[0, 0.4, -0.3]}>
        <mesh position={[0, 0.12, 0.3]}>
          <boxGeometry args={[0.85, 0.24, 0.6]} />
          <meshStandardMaterial color="#B96E38" />
        </mesh>

        <mesh position={[0, 0.12, 0.61]}>
          <boxGeometry args={[0.12, 0.24, 0.025]} />
          <meshStandardMaterial color="#FFD447" />
        </mesh>
      </group>

      {/* Golden lock */}
      <mesh position={[0, 0.23, 0.34]}>
        <boxGeometry args={[0.17, 0.17, 0.06]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.8}
        />
      </mesh>

      {/* Glow after opening */}
      {opened && (
        <pointLight
          position={[0, 0.8, 0]}
          color="#FFD700"
          intensity={2}
          distance={3}
        />
      )}

      {/* Interaction message */}
      <Html position={[0, 1, 0]} center>
        <div
          style={{
            display: nearby && !opened ? "block" : "none",
            background: "rgba(30, 30, 50, 0.85)",
            color: "white",
            padding: "7px 12px",
            borderRadius: "8px",
            fontSize: "13px",
            whiteSpace: "nowrap"
          }}
        >
          Press E to open 🎁
        </div>

        <div
          style={{
            display: opened ? "block" : "none",
            background: "rgba(30, 30, 50, 0.85)",
            color: "#FFE36E",
            padding: "7px 12px",
            borderRadius: "8px",
            fontSize: "13px",
            whiteSpace: "nowrap"
          }}
        >
          Treasure collected! ✨
        </div>
      </Html>
    </group>
  );
}

// ========================================
// 🧍 PLAYER / EXPLORER
// ========================================

function Explorer({
  controlsRef,
  onOpenTreasureChest,
  chestOpened,
  onNearChestChange
}) {
  const explorerRef = useRef();
  const keys = useRef({});
  const nearChestRef = useRef(false);
  const { camera } = useThree();

  const speed = 2.4;
  const chestPosition = [0, 0.52, -1.5];

  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase();

      if ([
        "w", "a", "s", "d",
        "arrowup", "arrowdown",
        "arrowleft", "arrowright", "e"
      ].includes(key)) {
        event.preventDefault();
        keys.current[key] = true;
      }
    };

    const handleKeyUp = (event) => {
      keys.current[event.key.toLowerCase()] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame((state, delta) => {
    if (!explorerRef.current) return;

    const player = explorerRef.current;

    let moveX = 0;
    let moveZ = 0;

    if (keys.current.w || keys.current.arrowup) moveZ -= 1;
    if (keys.current.s || keys.current.arrowdown) moveZ += 1;
    if (keys.current.a || keys.current.arrowleft) moveX -= 1;
    if (keys.current.d || keys.current.arrowright) moveX += 1;

    if (moveX !== 0 || moveZ !== 0) {
      const length = Math.sqrt(moveX * moveX + moveZ * moveZ);

      moveX /= length;
      moveZ /= length;

      player.position.x += moveX * speed * delta;
      player.position.z += moveZ * speed * delta;

      player.rotation.y = Math.atan2(moveX, moveZ);
    }

    // Keep the explorer on the island
    const distanceFromCenter = Math.sqrt(
      player.position.x ** 2 +
      player.position.z ** 2
    );

    if (distanceFromCenter > 2.65) {
      const angle = Math.atan2(
        player.position.z,
        player.position.x
      );

      player.position.x = Math.cos(angle) * 2.65;
      player.position.z = Math.sin(angle) * 2.65;
    }

    // Small walking animation
    player.position.y =
      0.52 +
      (moveX !== 0 || moveZ !== 0
        ? Math.abs(Math.sin(state.clock.elapsedTime * 10)) * 0.07
        : 0);

    // Check distance from treasure chest
    const dx = player.position.x - chestPosition[0];
    const dz = player.position.z - chestPosition[2];

    const isNearChest = Math.sqrt(dx * dx + dz * dz) < 1.25;

    if (isNearChest !== nearChestRef.current) {
      nearChestRef.current = isNearChest;
      onNearChestChange(isNearChest);
    }

    // Open chest when E is pressed nearby
    if (
      keys.current.e &&
      isNearChest &&
      !chestOpened
    ) {
      onOpenTreasureChest();
      keys.current.e = false;
    }

    // Smoothly follow the explorer with the camera
    if (controlsRef.current) {
      const target = controlsRef.current.target;

      target.x +=
        (player.position.x - target.x) *
        Math.min(delta * 2, 1);

      target.z +=
        (player.position.z - target.z) *
        Math.min(delta * 2, 1);

      camera.position.x +=
        (player.position.x - camera.position.x + 7) *
        Math.min(delta * 0.3, 1);

      camera.position.z +=
        (player.position.z - camera.position.z + 8) *
        Math.min(delta * 0.3, 1);
    }
  });

  return (
    <group ref={explorerRef} position={[-1, 0.52, 1]}>
      {/* Body */}
      <mesh position={[0, 0.35, 0]}>
        <capsuleGeometry args={[0.22, 0.45, 4, 8]} />
        <meshStandardMaterial color="#4F80E8" />
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.85, 0]}>
        <sphereGeometry args={[0.23, 16, 16]} />
        <meshStandardMaterial color="#FFD3A6" />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 1, -0.04]}>
        <sphereGeometry
          args={[0.23, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2]}
        />
        <meshStandardMaterial color="#51352C" />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.09, 0.87, 0.19]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color="#222222" />
      </mesh>

      <mesh position={[0.09, 0.87, 0.19]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color="#222222" />
      </mesh>

      {/* Left arm */}
      <mesh position={[-0.28, 0.35, 0]}>
        <capsuleGeometry args={[0.07, 0.3, 4, 8]} />
        <meshStandardMaterial color="#FFD3A6" />
      </mesh>

      {/* Right arm */}
      <mesh position={[0.28, 0.35, 0]}>
        <capsuleGeometry args={[0.07, 0.3, 4, 8]} />
        <meshStandardMaterial color="#FFD3A6" />
      </mesh>

      {/* Left leg */}
      <mesh position={[-0.12, -0.05, 0]}>
        <capsuleGeometry args={[0.08, 0.25, 4, 8]} />
        <meshStandardMaterial color="#344A78" />
      </mesh>

      {/* Right leg */}
      <mesh position={[0.12, -0.05, 0]}>
        <capsuleGeometry args={[0.08, 0.25, 4, 8]} />
        <meshStandardMaterial color="#344A78" />
      </mesh>
    </group>
  );
}

// ========================================
// 🐰 BUNNY COMPANION
// ========================================

function PetCompanion({
  onPetBunny,
  petPetted,
  controlsRef,
  onFeedBunny,
  petHappiness
}) {
  const petRef = useRef();
  const leftEarRef = useRef();
  const rightEarRef = useRef();
  const carrotRef = useRef();

  const [nearPet, setNearPet] = useState(false);
  const [happyJump, setHappyJump] = useState(false);
  const [feeding, setFeeding] = useState(false);

  const nearPetRef = useRef(false);
  const jumpRef = useRef(false);
  const jumpStartRef = useRef(0);

  const feedingRef = useRef(false);
  const feedProgressRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.repeat) return;

      // Pet the bunny using E
      if (
        event.key.toLowerCase() === "e" &&
        nearPetRef.current &&
        !jumpRef.current
      ) {
        jumpRef.current = true;
        jumpStartRef.current = 0;
        setHappyJump(true);

        onPetBunny?.();
      }

      // Feed the bunny using F
      if (
        event.key.toLowerCase() === "f" &&
        nearPetRef.current &&
        !feedingRef.current &&
        petHappiness < 100
      ) {
        feedingRef.current = true;
        feedProgressRef.current = 0;

        setFeeding(true);

        if (carrotRef.current) {
          carrotRef.current.position.set(0.7, 0.1, 0.55);
        }

        onFeedBunny?.();

        // Make the bunny jump happily
        jumpRef.current = true;
        jumpStartRef.current = 0;
        setHappyJump(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onPetBunny, onFeedBunny, petHappiness]);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (!petRef.current) return;

    // Bunny position
    const bunnyX = petRef.current.position.x;
    const bunnyZ = petRef.current.position.z;

    // Check explorer distance
    const explorerTarget = controlsRef.current?.target;

    let isNear = false;

    if (explorerTarget) {
      const distance = Math.sqrt(
        (explorerTarget.x - bunnyX) ** 2 +
        (explorerTarget.z - bunnyZ) ** 2
      );

      isNear = distance < 1.8;
    }

    if (isNear !== nearPetRef.current) {
      nearPetRef.current = isNear;
      setNearPet(isNear);
    }

    // Bunny movement
    petRef.current.position.x =
      1.4 + Math.sin(time * 0.5) * 0.7;

    petRef.current.position.z =
      1.2 + Math.cos(time * 0.5) * 0.5;

    // Normal hopping
    let hop = Math.abs(Math.sin(time * 3)) * 0.25;

    // Happy jump
    if (jumpRef.current) {
      jumpStartRef.current += delta;

      hop +=
        Math.sin(
          Math.min(jumpStartRef.current / 0.7, 1) *
          Math.PI
        ) * 0.9;

      if (jumpStartRef.current >= 0.7) {
        jumpRef.current = false;
        setHappyJump(false);
      }
    }

    petRef.current.position.y = 0.55 + hop;

    petRef.current.rotation.y = Math.sin(time * 0.5);

    // Animate carrot towards bunny's mouth
    if (feedingRef.current && carrotRef.current) {
      feedProgressRef.current += delta / 0.65;

      const progress = Math.min(
        feedProgressRef.current,
        1
      );

      const start = { x: 0.7, y: 0.1, z: 0.55 };
      const end = { x: 0, y: 0.28, z: 0.48 };

      carrotRef.current.position.set(
        start.x + (end.x - start.x) * progress,
        start.y + (end.y - start.y) * progress,
        start.z + (end.z - start.z) * progress
      );

      carrotRef.current.rotation.z =
        -0.5 + progress * 0.5;

      carrotRef.current.scale.setScalar(
        Math.max(0, 1 - progress * 0.3)
      );

      if (progress >= 1) {
        feedingRef.current = false;
        setFeeding(false);

        carrotRef.current.scale.setScalar(1);
      }
    }

    // Ear animation
    if (leftEarRef.current) {
      leftEarRef.current.rotation.z =
        Math.sin(time * 4) * 0.12;
    }

    if (rightEarRef.current) {
      rightEarRef.current.rotation.z =
        -Math.sin(time * 4) * 0.12;
    }
  });

  return (
    <group>
      <group ref={petRef} position={[1.4, 0.55, 1.2]}>

        {/* Bunny body */}
        <mesh castShadow>
          <sphereGeometry args={[0.32, 16, 16]} />
          <meshStandardMaterial color="#fff1d6" />
        </mesh>

        {/* Bunny head */}
        <mesh position={[0, 0.35, 0.22]} castShadow>
          <sphereGeometry args={[0.24, 16, 16]} />
          <meshStandardMaterial color="#fff1d6" />
        </mesh>

        {/* Bunny ears */}
        <mesh
          ref={leftEarRef}
          position={[-0.13, 0.68, 0.2]}
        >
          <capsuleGeometry args={[0.07, 0.25, 4, 8]} />
          <meshStandardMaterial color="#fff1d6" />
        </mesh>

        <mesh
          ref={rightEarRef}
          position={[0.13, 0.68, 0.2]}
        >
          <capsuleGeometry args={[0.07, 0.25, 4, 8]} />
          <meshStandardMaterial color="#fff1d6" />
        </mesh>

        {/* Bunny eyes */}
        <mesh position={[-0.09, 0.38, 0.43]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial color="#292929" />
        </mesh>

        <mesh position={[0.09, 0.38, 0.43]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial color="#292929" />
        </mesh>

        {/* Bunny nose */}
        <mesh position={[0, 0.29, 0.46]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshStandardMaterial color="#ff9cae" />
        </mesh>

        {/* Bunny tail */}
        <mesh position={[0, -0.05, -0.3]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="white" />
        </mesh>

        {/* Animated carrot */}
        <group
          ref={carrotRef}
          position={[0.7, 0.1, 0.55]}
          visible={feeding}
        >
          {/* Orange carrot */}
          <mesh rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.13, 0.42, 8]} />
            <meshStandardMaterial color="#FF8C32" />
          </mesh>

          {/* Green leaves */}
          <mesh
            position={[-0.08, 0.18, 0]}
            rotation={[0, 0, -0.6]}
          >
            <coneGeometry args={[0.07, 0.22, 6]} />
            <meshStandardMaterial color="#42B96B" />
          </mesh>

          <mesh
            position={[0.08, 0.18, 0]}
            rotation={[0, 0, 0.6]}
          >
            <coneGeometry args={[0.07, 0.22, 6]} />
            <meshStandardMaterial color="#65CF76" />
          </mesh>
        </group>
      </group>

      {/* Bunny interaction message */}
      {nearPet && (
        <Html position={[1.4, 1.8, 1.2]} center>
          <div
            style={{
              background: "white",
              color: "#563b70",
              padding: "10px 14px",
              borderRadius: "12px",
              whiteSpace: "nowrap",
              fontWeight: "bold",
              fontSize: "13px",
              textAlign: "center",
              boxShadow: "0 3px 12px #0002"
            }}
          >
            {feeding
              ? "Yummy carrot! 🥕"
              : happyJump
                ? "Yay! Thank you! ❤️"
                : petHappiness >= 100
                  ? "My happiness is full! ❤️"
                  : petPetted
                    ? "Your bunny loves you! ❤️"
                    : "E: Pet 🐰 | F: Feed 🥕"}

            {/* Happiness bar */}
            <div
              style={{
                marginTop: "6px",
                background: "#eee",
                height: "7px",
                width: "120px",
                borderRadius: "10px",
                overflow: "hidden"
              }}
            >
              <div
                style={{
                  width: `${petHappiness}%`,
                  height: "100%",
                  background: "#ff9f43",
                  borderRadius: "10px"
                }}
              />
            </div>

            <small>
              Happiness: {petHappiness}/100
            </small>
          </div>
        </Html>
      )}
    </group>
  );
}

// ========================================
// 🌈 MAIN ISLAND SCENE
// ========================================

function IslandScene({
  onCollectStar,
  starCollected,
  onOpenTreasureChest,
  chestOpened,
  onPetBunny,
  petPetted,
  onFeedBunny,
  petHappiness
}) {
  const controlsRef = useRef();
  const [nearChest, setNearChest] = useState(false);

  return (
    <>
      {/* Sky */}
      <color attach="background" args={["#BCE9FA"]} />

      {/* Lighting */}
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={2}
        castShadow
      />

      {/* Animated clouds */}
      <Cloud position={[-4, 3.5, -2]} scale={1.2} speed={0.25} />
      <Cloud position={[3, 4, -3]} scale={0.9} speed={0.2} />
      <Cloud position={[-2, 4.5, 3]} scale={0.7} speed={0.15} />

      {/* Island rocky base */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <cylinderGeometry args={[3.4, 2.5, 1.1, 8]} />
        <meshStandardMaterial color="#A97855" />
      </mesh>

      {/* Grass surface */}
      <mesh position={[0, 0.43, 0]} receiveShadow>
        <cylinderGeometry args={[3.42, 3.42, 0.18, 8]} />
        <meshStandardMaterial color="#85D68D" />
      </mesh>

      {/* Waterfall */}
      <Waterfall />

      {/* House */}
      <House position={[0.8, 0.55, 0.5]} />

      {/* Trees */}
      <Tree position={[-1.8, 0.5, -0.8]} scale={0.9} />
      <Tree position={[2, 0.5, -1.2]} scale={0.8} />
      <Tree position={[-1.8, 0.5, 1.3]} scale={0.65} />

      {/* Rocks */}
      <mesh position={[-0.8, 0.7, -1.8]}>
        <dodecahedronGeometry args={[0.3]} />
        <meshStandardMaterial color="#B9A7D8" />
      </mesh>

      <mesh position={[1.9, 0.65, 1.4]}>
        <dodecahedronGeometry args={[0.25]} />
        <meshStandardMaterial color="#D7C1A7" />
      </mesh>

      {/* Flowers */}
      <mesh position={[-0.6, 0.57, 1.9]}>
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshStandardMaterial color="#FF80B5" />
      </mesh>

      <mesh position={[0.2, 0.57, 2]}>
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshStandardMaterial color="#FFE36E" />
      </mesh>

      <mesh position={[1.5, 0.57, -1.8]}>
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshStandardMaterial color="#A58AF5" />
      </mesh>

      {/* Treasure chest */}
      <TreasureChest
        position={[0, 0.52, -1.5]}
        opened={chestOpened}
        nearby={nearChest}
      />

      {/* Explorer */}
      <Explorer
        controlsRef={controlsRef}
        onOpenTreasureChest={onOpenTreasureChest}
        chestOpened={chestOpened}
        onNearChestChange={setNearChest}
      />

      {/* Bunny companion */}
      <PetCompanion
        onPetBunny={onPetBunny}
        petPetted={petPetted}
        controlsRef={controlsRef}
        onFeedBunny={onFeedBunny}
        petHappiness={petHappiness}
      />

      {/* Collectible star */}
      {!starCollected && (
        <CollectibleStar onCollect={onCollectStar} />
      )}

      {/* Camera controls */}
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableRotate={true}
        enableZoom={true}
        enablePan={false}
        enableDamping={true}
        dampingFactor={0.08}
        rotateSpeed={0.8}
        zoomSpeed={0.8}
        minDistance={5}
        maxDistance={15}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 1.8}
        target={[0, 0.5, 0]}
      />
    </>
  );
}

export default IslandScene;
