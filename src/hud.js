export function createHUD(maxLives) {
  const scoreDisplay = document.getElementById('score-display');
  const healthBar = document.getElementById('health-bar');

  // Szívek legenerálása a kezdő életek száma alapján (CONFIG.defaultGameSettings.startLives)
  const hearts = [];
  healthBar.replaceChildren(); // esetleges régi tartalom törlése

  for (let i = 0; i < maxLives; i++) {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.id = `heart-${i + 1}`;
    heart.textContent = '❤️';
    healthBar.appendChild(heart);
    hearts.push(heart);
  }

  let currentScore = -1;
  let currentLives = -1;

  function update(gameState) {
    // Csak akkor nyúlunk a DOM-hoz, ha tényleg változott az érték (teljesítmény optimalizálás)
    if (currentScore !== gameState.score) {
      scoreDisplay.innerText = gameState.score;
      currentScore = gameState.score;
    }

    if (currentLives !== gameState.lives) {
      hearts.forEach((heart, index) => {
        // Ha az index kisebb, mint ahány élete van, akkor piros, különben szürke (elvesztett)
        if (index < gameState.lives) {
          heart.classList.remove('lost');
        } else {
          heart.classList.add('lost');
        }
      });
      currentLives = gameState.lives;
    }
  }

  return {
    update,
  };
}
