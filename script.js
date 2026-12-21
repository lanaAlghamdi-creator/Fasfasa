const startBtn = document.getElementById("start-btn");
const waxBtn = document.getElementById("wax-btn");
const gemBtns = document.querySelectorAll(".gem-btn");
const mat = document.getElementById("mat");
const gemCountText = document.getElementById("gem-count");
const penStatus = document.getElementById("pen-status");
const tik = document.querySelector("audio");

// AI-ASSISTED (Screenshot 2): one dip of wax holds this many gems
const WAX_PER_DIP = 5;

let started = false;
let waxLeft = 0; // AI-ASSISTED (Screenshot 2): how many gems the pen can still place
let heldColor = null;
let gemCount = 0;

startBtn.addEventListener("click", function () {
  started = true;
  penStatus.textContent = "ready! dip your pen";
});

// AI-ASSISTED (Screenshot 2): dipping refills the wax to 5.
// It keeps a real number instead of just "wax on / wax off".
waxBtn.addEventListener("click", function () {
  if (!started) {
    penStatus.textContent = "press start first";
    return;
  }
  waxLeft = WAX_PER_DIP;
  penStatus.textContent = "waxed! " + waxLeft + " gems";
});

gemBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (!started) {
      penStatus.textContent = "press start first";
      return;
    }
    heldColor = btn.dataset.color;
    gemBtns.forEach(function (other) {
      other.classList.remove("selected");
    });
    btn.classList.add("selected");
    penStatus.textContent = "holding " + heldColor;
  });
});

mat.addEventListener("click", function (event) {
  if (heldColor === null) {
    penStatus.textContent = "pick a gem first";
    return;
  }
  // AI-ASSISTED (Screenshot 2): no wax left means no gem gets placed
  if (waxLeft === 0) {
    penStatus.textContent = "out of wax! dip again";
    return;
  }

  /*
    AI-ASSISTED (Screenshot 1): put the gem exactly where you clicked.
    event.clientX/Y = where you clicked in the browser window.
    getBoundingClientRect() = where the mat is in the browser window.
    Subtracting one from the other gives the spot inside the mat, so it
    still works after scrolling or resizing. clientLeft/clientTop is the
    width of the mat's border, which is removed so the gem isn't off by 3px.
  */
  const box = mat.getBoundingClientRect();
  const x = event.clientX - box.left - mat.clientLeft;
  const y = event.clientY - box.top - mat.clientTop;

  // Make a new gem for every click (so many gems can sit on the mat)
  const gem = document.createElement("span");
  gem.className = "gem " + heldColor;
  gem.style.left = x + "px";
  gem.style.top = y + "px";
  mat.appendChild(gem);

  gemCount = gemCount + 1;
  gemCountText.textContent = gemCount;

  // AI-ASSISTED (Screenshot 2): each gem uses up one wax
  waxLeft = waxLeft - 1;

  if (waxLeft > 0) {
    penStatus.textContent = "tik! " + waxLeft + " left";
  } else {
    penStatus.textContent = "out of wax! dip again";
  }

  tik.currentTime = 0;
  tik.play();
});
