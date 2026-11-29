const beepSound = document.getElementById("beepSound");
const playButton = document.getElementById("playBeep");

function beep() {
  beepSound.play();
}

playButton.addEventListener("click", beep);

const click1 = document.getElementById("click1");
const click2 = document.getElementById("click2");
const click3 = document.getElementById("click3");

const clickySounds = [
  click1,
  click2,
  click3
];

console.log(
  "clicky sounds",
  clickySounds
);
console.log(clickySounds[3]);
console.log(clickySounds[2]);

function playClickySound() {
  const randomIndex = Math.floor(
    Math.random() * clickySounds.length
  );
  clickySounds[randomIndex].play();
}
const clickyButton = document.getElementById("clicky-button");
clickyButton.addEventListener("click", playClickySound);





function printId(event) {
  console.log(event.target.id);
}

playBeepButton.addEventListener("click", printId);

const key1 = document.getElementById("key-1");
key1.addEventListener("click", printId);
const key2 = document.getElementById("key-2");
key2.addEventListener("click", printId);
