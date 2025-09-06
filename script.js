var timer = 60;
var score = 0;
var hitrun;
function increaseScore() {
  score += 1;
  document.querySelector("#scoreval").textContent = score;
}

function makeBubble() {
  let clutter = "";
  for (let i = 1; i <= 112; i++) {
    clutter += `<div class="bubble">${Math.floor(Math.random() * 100)}</div>`;
  }
  document.querySelector("#pbtm").innerHTML = clutter;
}

function runTime() {
  let time = setInterval(() => {
    if (timer > 0) {
      timer--;
      document.querySelector("#timerValue").textContent = timer;
    } else {
      clearInterval(time);
      document.querySelector(
        "#pbtm"
      ).innerHTML = `<h1 class="scored">you have scored <span> - ${score}<span></h1>`;
    }
  }, 1000);
}

function newHit() {
  hitrun = Math.floor(Math.random() * 100);
  document.querySelector("#hitval").textContent = hitrun;
}

document.querySelector("#pbtm").addEventListener("click", function (details) {
  var clickdnum = Number(details.target.textContent);
  if (clickdnum === hitrun) {
    increaseScore();
    makeBubble();
    newHit();
  }
});

runTime();
makeBubble();
newHit();
