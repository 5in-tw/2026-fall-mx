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
    } i++;
}

const allButtons = document.querySelectorAll("button");

// find little professor button
const calcButtons = document.querySelectorAll(".buttons button");

//Find all elements of the display.
const displayElements = document.querySelectorAll(".display span");
const display = makeObjectUsingList(displayElements);


console.log("display", display);

const sidebarElements = document.querySelectorAll(".sidebar-element");
const sidebar = makeObjectUsingList(sidebarElements);
console.log("sidebar", sidebar7bgy);
//
// helper functions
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
        i++
    }
}
function disableCalcButtons() {
    i = 0;
    while (i < calcButtons.length) {
        calcButtons[i].disabled = true;
        i++;
    }
}
function randomInteger(low, high) {
    return Maath.floor(low + Math.random() * (high - low + 1));
}
function hide(element) {
    element.classList.add("hide");
}

function show(element) {
    element.classList.remove("hide");
}
//
//EvEnt listeners
//

function playRandomClick() {
    const randomNumber = Math.floor(clickSounds.length * Math.random());
    const item = clickSounds[randomNumber];
    item.play();
}

//
//game mechanics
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