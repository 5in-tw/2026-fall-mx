let i;
const audioElements = document.querySelectorAll("audio");
    

const audio = {
    error: null,
    succes: null,
};
const clickySounds = [];
i = 0;
while (i < audioElements.length) {
   
    const audioElement = audioElements[i];
    const id = audioElement.id;
     if (id === "error"){
        audio.error = audioElement;
     } else if (id === "success"){
        audio.succes = audioElement;
     }else{
        clickySounds.push(audioElement);
     }
    i++;
};


const allButtons = document.querySelectorAll("button");


const calcButtons = document.querySelectorAll(".buttons button");

//Find Little Professor buttons.
const displayElements = document.querySelectorAll(".display span");
const display = {};
i = 0;
while (i < displayElements.length) {
    const item = displayElements[i];
    display[item.id] = item;
    i++;
}
console.log("display", display);
//
//HELPER FUNCTIONS
//

function hideAllDisplayElements() {
    i = 0;
    while (i < displayElements.length) {
     hide(displayElements[i]); 
     i++;
    }
}

function disableClacButtons() {
 i = 0;
 while (i < calcButtons.length){
    calcButtons[i].disabled = true;
    i++;
 }
}
function randomInteger(low, high) {
    return Math.floor(low + Math.random() * (high - low + 1));
}

function hide(element) {
  element.classList.add("hide");  
}

function show (element) {
   element.classList.remove("hide"); 
}

//
//EVENT LISTENRS
//

function playRandomClick() {
    const randomNumber = Math.floor(clickySounds.length * Math.random())
    const item = clickySounds[randomNumber];
    item.play();

}

//
//GAME MECHAICS
//

function setup() {
    i = 0;
    while(i < allButtons.length) {
     let button = allButtons[i]; 
     button.addEventListener("click", playRandomClick);
     i++;
    }

    hideAllDisplayElements();
    disableClacButtons();
}
setup();


