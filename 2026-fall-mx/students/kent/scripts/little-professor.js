let i;
const audioElements = document.querySelectorAll("audio");

const audio = {
    error: null,
    success: null,
};

const clickSounds = [];

i = 0;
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

const sidebarElement = document.querySelectorAll(".sidebar-element");
const sidebar = makeObjectUsingList(sidebarElement);

console.log("sidebar", sidebar);

//
// HELPER FUNCTIONS
//

function makeObjectUsingList(list) {
    const container = {};
    let i = 0;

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

// Enable calculator buttons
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
// EVENT LISTENERS
//

function playRandomClick() {
    if (clickSounds.length === 0) {
        return;
    }

    const randomNumber = Math.floor(clickSounds.length * Math.random());
    const item = clickSounds[randomNumber];
    item.play();
}

//
// GAME MECHANICS
//

function setup() {
    i = 0;
    while (i < allButtons.length) {
        let button = allButtons[i];
        button.addEventListener("click", playRandomClick);
        i++;
    }

    hideAllDisplayElements();
    disableCalcButtons();
}

setup();
