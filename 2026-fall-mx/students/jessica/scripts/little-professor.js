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


//
//HELPER FUNCTIONS
//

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
}
setup();


