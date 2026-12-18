let number1, number2, answer, score;
let question = 1;
let attempt = 1;
const TOTAL_QUETIONS = 10;
const TOTAL_ATTEMPTS = 3;
let math = "add";
let difficulty = "easy";


let i;
const audioElements = document.querySelectorAll("audio");


const audio = {
    error: null,
    success: null,
};
const clickSounds = [];
i = 0
while (i < audioElements.length) {




    const audioElement = audioElements[i];


    const id = audioElement.id;




    if (id === "error") {
        audio.error = audioElement;
    } else if (id === "success") {
        audio.success = audioElement;
    } else {
        clickSounds.push(audioElement);
    }




    i++;
}



const allButtons = document.querySelectorAll("button");

const calcButtons = document.querySelectorAll(".buttons button");

const displayElements = document.querySelectorAll(".display span");
const display = makeObjectUsingList(displayElements);


console.log("display", display);


//Find all elements of the sidebar.
const sidebarElememts = document.querySelectorAll(".sidebar-element");
const sidebar = makeObjectUsingList(sidebarElememts);
console.log("sidebar", sidebar);

//
// HELPER FUNCTIONS
//

function makeObjectUsingList(list) {
    const container = {};
    i = 0;
    while (i < list.length) {
        const item = list[i];
        container[item.id] = item;
        i++;
    }
    return container;
}

function hideAllDisplayElements() {
    i = 0;
    while (i < displayElements.length) {
        hide(displayElements[i]);


        i++;
    }
}


function disableCalcButtons() {
    i = 0;
    while (i < calcButtons.length) {
        calcButtons[i].disabled = true;


        i++;
    }
}

function enableCalcButtons() {
    i = 0;
    while (i < calcButtons.length) {
        calcButtons[i].disabled = false;
        i++;
    }
}

function randomInteger(low, high) {
    return Math.floor(low + Math.random() * (high - low + 1));
}


function hide(element) {
    element.classList.add("hide");
}


function show(element) {
    element.classList.remove("hide");
}

//
//EVENT LISTEVENRS
//

function pressButton(event) {
    let button = event.target;
    let buttonText = button.textContent;

    if (buttonText === "C") {
        display.guess.textContent = "";
        enableCalcButtons();
        hide(display.wrong);
        // Clear 
    } else if (buttonText === "GO") {
        answerQuestion();
    } else {
        display.guess.textContent = buttonText = display.guess.textContent + buttonText;
    }
}


function playRandomClick() {
    const randomNumber = Math.floor(clickSounds.length * Math.random());
    const item = clickSounds[randomNumber];
    item.play();
}




//
//GAME MECHANICS
//

function answerQuestion() {
    let guess = Number.parseInt(display.guess.textContent);
    if (guess === answer) {
        // If we are corret!
        if (attempt === 1) {
            score++;
            sidebar.score.textContent = score;
        }
        show(display.correct);
        disableCalcButtons();
        sidebar.nextButton.disabled = false;
        question++;
        audio.success.play();
    } else {
        // If we guess wrong!
        attempt++;
        show(display.wrong);
        audio.error.play();

        if (question > TOTAL_ATTEMPTS) {
          hide(display.try);
          show(display.answer);
          show(display.correct);
          sidebar.nextButton.disabled = false;
          disableCalcButtons();
          question++;      
        } else {
          show(display.try);
          disableCalcButtons();
          const clearButton = document.getElementById('clear');
          clearButton.disabled = false;
        }
    }

    if (question > TOTAL_ATTEMPTS) {
        hide(sidebar.nextForm);
        show(sidebar.startForm);
    }
    console.log(guess, answer)
}

function startGame() {
    hide(sidebar.startForm);
    show(sidebar.nextForm);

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

    if (math === "add") {
        number1 = randomInteger(low, high);
        number2 = randomInteger(low, high);
        answer = number1 + number2;
    }

    display.number1.textContent = number1;
    display.number2.textContent = number2;
    display.answer.textContent = answer;

    show(display.number1);
    show(display[math]);
    show(display.number2);
    show(display.equal);
    show(display.guess);
    enableCalcButtons();
}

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

if (math === "add") {
    number1 = randomInteger(low, high);
    number2 = randomInteger(low, high);
    answer = number1 + number2;
}

display.number1.textContent = number1;
display.number2.textContent = number2;
display.answer.textContent = answer;

show(display.number1);
show(display[math]);
show(display.number2);
show(display.equal);
show(display.guess);


function setup() {
    i = 0;
    while (i < allButtons.length) {
        let button = allButtons[i];
        button.addEventListener("click", playRandomClick);

        if (button.id === "startButton") {
            button.addEventListener("click", startGame);
        }
        if (button.id === "nextButton") {
            button.addEventListener("click", nextQuestion);
        }
        i++;
    }

    i = 0;
    while (i < calcButtons.length) {
        calcButtons[i].addEventListener("click", pressButton);
        i++;
    }

    hideAllDisplayElements();
    disableCalcButtons();

    hide(sidebar.win);

    hide(sidebar.nextForm);
}
setup();