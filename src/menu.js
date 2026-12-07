export function createMenu(onStart, onPause, onResume, onRestart, onMainMenu) {
    const mainMenu = document.querySelector('#main-menu');
    const pauseMenu = document.querySelector('#pause-menu');
    const gameOverMenu = document.querySelector('#game-over');

    const startButton = document.querySelector('#start-button');
    const pauseButton = document.querySelector('#pause-button');
    const resumeButton = document.querySelector('#resume-button');
    const restartButton = document.querySelector('#restart-button');
    const pauseRestartButton = document.querySelector('#pause-restart-button');
    const pauseMainMenuButton = document.querySelector('#pause-main-menu-button');
    const gameOverMainMenuButton = document.querySelector('#game-over-main-menu-button');

    const finalScore = document.querySelector('#final-score');
    const hud = document.querySelector('#hud');

    function showMainMenu() {
    mainMenu.style.display = 'block';
    pauseMenu.style.display = 'none';
    gameOverMenu.style.display = 'none';
    hud.style.display = 'none';
    }

    function showPauseMenu() {
    mainMenu.style.display = 'none';
    pauseMenu.style.display = 'block';
    gameOverMenu.style.display = 'none';
    hud.style.display = 'flex';
    pauseButton.style.display = 'none';
    }

    function showGameOverMenu(score) {
    mainMenu.style.display = 'none';
    pauseMenu.style.display = 'none';
    gameOverMenu.style.display = 'block';
    hud.style.display = 'none';

    finalScore.textContent = score;
    }

    function showPlaying() {
    mainMenu.style.display = 'none';
    pauseMenu.style.display = 'none';
    gameOverMenu.style.display = 'none';
    hud.style.display = 'flex';
    pauseButton.style.display = 'block';
    }

    startButton.addEventListener('click', onStart);
    pauseButton.addEventListener('click', onPause);
    resumeButton.addEventListener('click', onResume);

    restartButton.addEventListener('click', onRestart);
    pauseRestartButton.addEventListener('click', onRestart);

    pauseMainMenuButton.addEventListener('click', onMainMenu);
    gameOverMainMenuButton.addEventListener('click', onMainMenu);

    return {
    showMainMenu,
    showPauseMenu,
    showGameOverMenu,
    showPlaying
    };

}