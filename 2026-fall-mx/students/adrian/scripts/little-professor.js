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
const displayElements=document.querySelectorAll(".display span");
const display = {};
i=0;
while (i<displayElements.length){
    const item=displayElements[i];
    display[item.id]=item;
    i++;
}
console.log("display")
//
//HELPER FUNCTION
//
function hideAllDisplayElements(){
    i=0
    while(i<displayElements.length){
        hide(displayElements[i]);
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
}
setup();