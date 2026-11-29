// Find the keypress sounds.
const keypressSounds = document.querySelectorAll("[data-keypress-audio]");

// Find buttons that should make a keypress sound.
const keypressButtons = document.querySelectorAll("[data-keypress]");

// Play a random keypress sound.
function playRandomKeypress() {
  // Get a random integer less than the length of the keypress
  const randomNumber = Math.floor(
    Math.random() * keypressSounds.length
  );
  keypressSounds[randomNumber].play();
}

// Have the 
function makeButtonPlayKeypress(button) {
  button.addEventListener("click", playRandomKeypress);
}

keypressButtons.forEach(makeButtonPlayKeypress);
