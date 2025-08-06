let gameBox = document.querySelectorAll(".game_box div");
let start = document.getElementById("start");
let scoreText = document.getElementById("score");
let reset = document.getElementById("reset");
let level = document.getElementById("level");

let sequence = [];
let playerSequence = [];
let acceptingInput = false;

// Reset button
reset.addEventListener('click', () => {
  scoreText.innerText = "Let's Play the game...";
  level.innerText = "Level : 0";
  sequence = [];
  playerSequence = [];
  acceptingInput = false;
  start.innerText = "Start Game";
});

// Helper: get color index from id
const getColorIndex = (id) => {
  if (id === "red") return 0;
  if (id === "blue") return 1;
  if (id === "green") return 2;
  return 3;
};

// Check function
const check = () => {
  const currentIndex = playerSequence.length - 1;
  if (playerSequence[currentIndex] !== sequence[currentIndex]) {
    scoreText.innerText = "You lost... your score is " + (sequence.length - 1);
    level.innerText = "Level : 0";
    sequence = [];
    playerSequence = [];
    acceptingInput = false;
    start.innerText = "Start Game";
    return;
  }

  // If full correct sequence entered
  if (playerSequence.length === sequence.length) {
    level.innerText = "Level: " + sequence.length;
    playerSequence = [];
    acceptingInput = false;

    // Add delay before next level
    setTimeout(() => {
      MyGame();
    }, 1000);
  }
};

// Color flash animation
const flashColor = (index) => {
  const originalColors = ["red", "blue", "green", "yellow"];
  const flashColors = ["#fa91a1ff", "#a399d5ff", "#9dc1a97c", "#ebebbaff"];

  gameBox[index].style.backgroundColor = flashColors[index];
  setTimeout(() => {
    gameBox[index].style.backgroundColor = originalColors[index];
  }, 500);
};

// Handle game box clicks
gameBox.forEach((game, index) => {
  game.addEventListener("click", () => {
    if (!acceptingInput) return;

    flashColor(index); // give feedback
    playerSequence.push(index);
    check();
  });
});

// Main game function
const MyGame = () => {
  // Disable input until sequence is shown
  acceptingInput = false;

  // Add new color
  let randomNumber = Math.floor(Math.random() * 4);
  sequence.push(randomNumber);

  // Show entire sequence one by one
  let i = 0;
  let interval = setInterval(() => {
    flashColor(sequence[i]);
    i++;
    if (i === sequence.length) {
      clearInterval(interval);
      acceptingInput = true;
    }
  }, 700);

  start.innerText = "Next Level";
};

// Start button
start.addEventListener("click", () => {
  if (sequence.length === 0) {
    // First time start
    MyGame();
  }
});
