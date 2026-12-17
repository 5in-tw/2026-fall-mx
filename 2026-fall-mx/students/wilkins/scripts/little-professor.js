let number1, number2, answer, score;
let question = 1;
let attempt = 1;
const TOTAL_QUESTIONS = 10;
const TOTAL_ATTEMPTS = 3;
let math = "add";
let difficulty = "easy";
let i;

// Find all audio elements.
const audioElements = document.querySelectorAll("audio");
const audio = {
  error: null,
  success: null,
  win: null,
};
const clickSounds = [];
// Add all the audio elements to the audio object or to clickSounds.
i = 0;
while (i < audioElements.length) {
  const audioElement = audioElements[i];
  const id = audioElement.id;

  if (id === "error") {
    audio.error = audioElement;
  } else if (id === "success") {
    audio.success = audioElement;
  } else if (id === "win") {
    audio.win = audioElement;
  } else {
    clickSounds.push(audioElement);
  }
  i++;
}

// Find all button elements.
const allButtons = document.querySelectorAll("button");

// Find Little Professor buttons.
const calcButtons = document.querySelectorAll(".buttons button");

// Find all elements of the display.
const displayElements = document.querySelectorAll(".display span");
const display = makeObjectUsingList(displayElements);
console.log("display", display);

// Find all elements of the sidebar.
const sidebarElements = document.querySelectorAll(".sidebar-element");
const sidebar = makeObjectUsingList(sidebarElements);
console.log("sidebar", sidebar);

//
// HELPER FUNCTIONS
//

// Returns a new object with properties set to the IDs of the given elements.
function makeObjectUsingList(list) {
  const container = {};
  i = 0;
  while (i < list.length) {
    const item = list[i];
    const label = item.id;
    container[label] = item;
    i++;
  }
  return container;
}

// Hides all display elements.
function hideAllDisplayElements() {
  i = 0;
  while (i < displayElements.length) {
    hide(displayElements[i]);
    i++;
  }
}

// Disable all Little Professor buttons.
function disableCalcButtons() {
  i = 0;
  while (i < calcButtons.length) {
    calcButtons[i].disabled = true;
    i++;
  }
}

// Enable all Little Professor buttons.
function enableCalcButtons() {
  i = 0;
  while (i < calcButtons.length) {
    calcButtons[i].disabled = false;
    i++;
  }
}

function notZero(number) {
  if (number === 0) {
    return 1;
  }
  return number;
}

// Returns a whole number between the given low and high numbers.
function randomInteger(low, high) {
  return Math.floor(low + Math.random() * (high - low + 1));
}

// Hides an element by adding the "hide" class to it.
function hide(element) {
  element.classList.add("hide");
}

// Shows an element by removing the "hide" class from it.
function show(element) {
  element.classList.remove("hide");
}

//
// EVENT LISTENERS
//

function changeSettings(event) {
  const input = event.target;

  if (input.name === "math") {
    math = input.value;
  }
  if (input.name === "difficulty") {
    difficulty = input.value;
  }
}

function pressButton(event) {
  let button = event.target;
  let buttonText = button.textContent;

  if (buttonText === "C") {
    display.guess.textContent = "";
    hide(display.wrong);
    enableCalcButtons();
  } else if (buttonText === "GO") {
    answerQuestion();
  } else {
    if (display.guess.textContent == "0") {
      display.guess.textContent = number;
    } else {
      display.guess.textContent = display.guess.textContent + number;
    }
  }
}

function playRandomClick() {
  const randomNumber = Math.floor(clickSounds.length * Math.random());
  const item = clickSounds[randomNumber];
  item.play();
}

//
// GAME MECHANICS
//

function answerQuestion() {
  if (display.guess.textContent) {

  let guess = Number.parseInt( display.guess.textContent );
  if (guess === answer) {
    if (attempt === 1) {
      score++;
      sidebar.score.textContent = score;
    }
    hide(display.try);
    show(display.correct);
    disableCalcButtons();
    sidebar.nextButton.disabled = false;
    question++;
    if (score === TOTAL_QUESTIONS) {
      show(sidebar.win);
      audio.win.play();
    } else {
      audio.success.play();
    }

  } else {
    attempt++;
    show(display.wrong);
    show(display.try);
    audio.error.play();

    disableCalcButtons();
    if (attempt > TOTAL_ATTEMPTS) {
      sidebar.nextButton.disabled = false;
      show(display.newline);
      show(display.answer);
      show(display.correct);
      hide(display.try);
      question++;
    } else {
      let clearButton = document.getElementById("clear");
      clearButton.disabled = false;
    }
  }
  if (question > TOTAL_QUESTIONS) {
    // Swap forms.
    hide(sidebar.nextForm);
    show(sidebar.startForm);
  }

  }
}

function startGame() {
  // Swap forms.
  hide(sidebar.startForm);
  show(sidebar.nextForm);

  // Reset score and question number.
  score = 0;
  sidebar.score.textContent = score;
  question = 1;
  hide(sidebar.win);

  nextQuestion();
}

function nextQuestion() {
  attempt = 1;
  sidebar.question.textContent = question;
  display.guess.textContent = "";
  hideAllDisplayElements();
  sidebar.nextButton.disabled = true;

  // Use the difficulty to determine random number ranges.
  let low = 0;
  let high = 10;
  if (difficulty === "medium") {
    low = 10;
    high = 50;
  }
  if (difficulty === "hard") {
    low = 20;
    high = 100;
  }

  // Generate a math question.
  if (math === "add") {
    number1 = randomInteger(notZero(low), high);
    number2 = randomInteger(low, high);
    answer = number1 + number2;
  }
  if (math === "subtract") {
    number1 = randomInteger(notZero(low), high);
    number2 = randomInteger(low, high);
    // Prevent negative numbers.
    if (number1 < number2) {
      const temp = number1;
      number1 = number2;
      number2 = temp;
    }
    answer = number1 - number2;
  }
  if (math === "multiply") {
    number1 = randomInteger(notZero(low), high);
    number2 = randomInteger(low, high);
    answer = number1 * number2;
  }
  if (math === "divide") {
    answer = randomInteger(low, high);
    number2 = randomInteger(notZero(low), high);
    number1 = answer * number2;
  }

  // Display the math problem.
  display.number1.textContent = number1;
  display.number2.textContent = number2;
  display.answer.textContent =
    number1 + " " + display[math].textContent + " " + number2 + " = " + answer;

  show(display.number1);
  show(display[math]);
  show(display.number2);
  show(display.equal);
  show(display.guess);
  enableCalcButtons();
}

//
// LOAD GAME
//

function setup() {
  // Add event listeners to buttons.
  i = 0;
  while (i < allButtons.length) {
    let button = allButtons[i];

    // Make all buttons make a clicking sound
    button.addEventListener("click", playRandomClick);

    // Add additional actions to start and next buttons.
    if (button.id === "startButton") {
      button.addEventListener("click", startGame);
    }
    if (button.id === "nextButton") {
      button.addEventListener("click", nextQuestion);
    }
    i++;
  }

  // Add event listeners to Little Professor buttons.
  i = 0;
  while (i < calcButtons.length) {
    calcButtons[i].addEventListener("click", pressButton);
    i++;
  }

  // Add event listener to start form
  sidebar.startForm.addEventListener("change", changeSettings);

  hideAllDisplayElements();
  disableCalcButtons();

  // Setup sidebar
  hide(sidebar.win);
  hide(sidebar.nextForm);
}
setup();
