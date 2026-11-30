let i;
const audioElements = document.querySelectorAll("audio");
console.log("audio", audioElements);

const audio = {
    error: null,
    success: null,
};
const clickSounds = [];
i = 0;
while (i < audioElements.length) {
    console.log(audioElements[i].src);
    const audioElement = audioElements[i];
    const id = audioElements.id;

    if (id === "error") {
        audio.error = audioElement;
    } else if (id === "success") {
        audio.success = audioElement;
    } else {
        clickSounds.push(audioElement);
    }
    i++;
}
console.log("audio", audio);
console.log("clickSounds", clickSounds);

const allButtons = document.querySelectorAll("button");

const calcButtons = document.querySelectorAll(".buttons button")

function randomInteger(low, high) {
    return Math.floor(low + Math.random() * (high - low + 1));
}

function hide(element) {
    element.classList.add("hide");
}

function show(element) {
    element.classList.remove("hide");
}

function playRandomClick() {
    const randomNumber = Math.floor(clickSounds.length * Math.random());
    const item = clickSounds(randomNumber);
    item.play();
}

function setup() {
    i = 0;
    while (i < allButtons.length) {
        let button = allButtons[i];
        button.addEventListener("click", playRandomClick);
        i++;
    }
}