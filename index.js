const homeScoreEl = document.getElementById("home-score");
const guestScoreEl = document.getElementById("guest-score");

let homeScore = 0;
let guestScore = 0;

// Home buttons
document.querySelector('[data-team="home"][data-points="1"]').onclick = () => {
  homeScore += 1;
  homeScoreEl.textContent = homeScore;
};

document.querySelector('[data-team="home"][data-points="2"]').onclick = () => {
  homeScore += 2;
  homeScoreEl.textContent = homeScore;
};

document.querySelector('[data-team="home"][data-points="3"]').onclick = () => {
  homeScore += 3;
  homeScoreEl.textContent = homeScore;
};

// Guest buttons
document.querySelector('[data-team="guest"][data-points="1"]').onclick = () => {
  guestScore += 1;
  guestScoreEl.textContent = guestScore;
};

document.querySelector('[data-team="guest"][data-points="2"]').onclick = () => {
  guestScore += 2;
  guestScoreEl.textContent = guestScore;
};

document.querySelector('[data-team="guest"][data-points="3"]').onclick = () => {
  guestScore += 3;
  guestScoreEl.textContent = guestScore;
};

// New game reset button
document.querySelector(".new-game__button").onclick = () => {
  homeScore = 0;
  guestScore = 0;
  homeScoreEl.textContent = "0";
  guestScoreEl.textContent = "0";
};
