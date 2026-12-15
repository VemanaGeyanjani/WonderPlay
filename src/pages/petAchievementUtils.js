
export const unlockPetAchievement = (achievementId) => {
  const storageKey = "wonderplay-pet-achievements";

  let unlocked = [];

  try {
    unlocked = JSON.parse(
      localStorage.getItem(storageKey)
    ) || [];
  } catch {
    unlocked = [];
  }

  if (unlocked.includes(achievementId)) {
    return;
  }

  unlocked.push(achievementId);

  localStorage.setItem(
    storageKey,
    JSON.stringify(unlocked)
  );

  window.dispatchEvent(
    new Event("pet-achievements-updated")
  );
};
