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
const calcButtons = document.querySelectorAll(".button button");

//
// helper functions
//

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
}
setup();