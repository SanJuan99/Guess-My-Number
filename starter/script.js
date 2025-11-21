'use strict';

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

const stylingAndText = function (style, text) {
  document.querySelector('.number').style.width = style;
  document.querySelector('.number').textContent = text;
};

const backgroundStyle = function (color) {
  document.querySelector('body').style.backgroundColor = color;
};

const displayScore = function (score) {
  document.querySelector('.score').textContent = score;
};

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess, typeof guess);

  //   When there's no input /////////////////
  if (!guess) {
    displayMessage('⛔ No number!');

    // When player wins ///////////////////
  } else if (guess === secretNumber) {
    displayMessage('🎉 Correct number!');
    backgroundStyle('#60b347');
    stylingAndText('30rem', secretNumber);

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }

    //  When guess is wrong ///////////////
  } else if (guess !== secretNumber) {
    if (score > 1) {
      displayMessage(guess > secretNumber ? '📈 Too high!' : '📉 Too low!');
      score--;
      displayScore(score);
    } else {
      displayMessage('💥 You lost the game!');
      displayScore(0);
    }
  }
});

// try again ////////////////
document.querySelector('.again').addEventListener('click', function () {
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  stylingAndText('15rem', '?');
  score = 20;
  displayScore(score);
  backgroundStyle('#222');
  displayMessage('Start guessing...');
  document.querySelector('.guess').value = '';
});
