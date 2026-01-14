const timerElement = document.querySelector("#timer-val")
let hitrn = 0;
let timer = 60;
let score = 0;

function increaseScore() {
  score += 10;
  document.querySelector("#score-val").textContent = score;
}

function makeBubble() {
  let clutter = "";

  for (let i = 1; i <= 160; i++) {
    let rn = Math.floor(Math.random() * 10);
    clutter += `<div class="bubble">${rn}</div>`;
  }

  document.querySelector("#pbtm").innerHTML = clutter;
}

function runTimer() {
  let timeInterval = setInterval(function() {
    if(timer > 0) {
      timer--;
      timerElement.innerHTML = timer;
    }
    else {
      clearInterval(timeInterval);
      document.querySelector("#pbtm").innerHTML = `<h1>Game Over</h1>`;
    }
  }, 1000);
}

function getNewHit() {
  hitrn = Math.floor(Math.random() * 10);
  document.querySelector("#hit-val").textContent = hitrn;
}

document.querySelector("#pbtm").addEventListener("click", function(details) {
  let clickedNum = Number(details.target.textContent);
  if(clickedNum === hitrn) {
    increaseScore();
    makeBubble();
    getNewHit();
  }
});

makeBubble();
runTimer();
getNewHit();