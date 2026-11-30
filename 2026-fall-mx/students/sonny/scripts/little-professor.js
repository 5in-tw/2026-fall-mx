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


const allbuttons = document.querySelectorAll("button");


const calcbutton = document.querySelectorAll(".buttons button");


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
//EVENT LISTTENERS
//

function playRandomClick() {
    const randomNumber = Math.floor(clickSounds.length * Math.random());
    const item = clickSounds[randomNumber];
    item.play();
}

//
//GAME MECHANICS
//
function setup() {
    i = 0;
    while (i < allbuttons.length) {
        let button = allbuttons[i];
        button.addEventListener("click", playRandomClick);
        i++;
    }
}
setup();



