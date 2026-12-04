let i;
const audioElements = document.querySelectorAll("audio");


const audio = {
    error: null,
    success: null,
};
i = 0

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
const caucButtons = document.querySelectorAll(".button butoon");
const displayElements = document.querySelectorAll(".display span");
const display = {};


const sidebarElements = document.querySelectorAll(",sidebar-element");
const sidebar = makeobjectUsingList(sidebarElements);
console.log("sidebar",sidebar)
//
//HELPER FUNCTION
//
function makeobjectUsingList(list) {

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
    i = 0
    while (i < displayElements.length) {
        hide(displayElements[i]);
        i++;
    }
}

function disableCalcButtons() {
    i = 0;
    while (i < displayElements.length) {
        caucButtons[i].disable = true;
        i++;
    }
}

function randomInteger(low, high) {
    return Math.floor(low + Math.random() * (high - low + 1))

}
function hide(element) {
    element.classList.add("hide");
}
function show(elements) {
    elements.classList.revove("hide");

}
//
//event listeners
//
function playRandomClick() {
    const randomNumber = Math.floor(clickSounds.length * Math.random());
    const item = clickSounds[randomNumber];
    item.play();
}
//
// GAME MECHANICS?
//

function setup() {
    i = 0
    while (i < allButtons.length) {
        let button = allButtons[i];
        button.addEventListener("click", playRandomClick);
        i++;
    }
    hideAllDisplayElements();
    disableCalcButtons();
}
setup();