
// ======================================
// 1. SELECTING HTML ELEMENTS
// ======================================

let buttonList = document.querySelectorAll("button");


// ======================================
// 2. SOUND MAP
// ======================================

let soundMap = {
    w: "./sounds/tom-1.mp3",
    a: "./sounds/tom-2.mp3",
    s: "./sounds/tom-3.mp3",
    d: "./sounds/tom-4.mp3",
    j: "./sounds/snare.mp3",
    k: "./sounds/crash.mp3",
    l: "./sounds/kick-bass.mp3"
};


// ======================================
// 3. PLAY SOUND FUNCTION
// ======================================

function playSound(keyPressed, volume = 1) {

    let sound = new Audio(soundMap[keyPressed]);

    sound.volume = volume;

    sound.play();

}


// ======================================
// 4. KEY PRESS ANIMATION
// ======================================

function keyPress(keyPressed, flashDuration = 100) {

    let currentInstrument = document.querySelector("." + keyPressed);

    if (!currentInstrument) return;

    currentInstrument.classList.add("pressed");


    function removeClass() {

        currentInstrument.classList.remove("pressed");

    }


    setTimeout(removeClass, flashDuration);

}


// ======================================
// 5. MOUSE CLICK EVENT
// ======================================

// Convert NodeList into Array using spread

let buttonsArray = [...buttonList];


// Add click event to all buttons

buttonsArray.forEach(function(button) {

    button.addEventListener("click", function() {

        let keyPressed = button.classList[0];

        keyPress(keyPressed);

        playSound(keyPressed);

    });

});


// ======================================
// 6. KEYBOARD EVENT
// ======================================

document.addEventListener("keypress", function(e) {

    let keyPressed = e.key.toLowerCase();


    if (soundMap[keyPressed] !== undefined) {

        keyPress(keyPressed);

        playSound(keyPressed);

    } else {

        console.log("Extra key:", keyPressed);

    }

});


// ======================================
// 7. PLAY MULTIPLE SOUNDS
// REST OPERATOR
// ======================================

function playMultiple(...keys) {

    keys.forEach(function(key) {

        playSound(key);

    });

}


// Example:
// playMultiple("w", "a", "s");


// ======================================
// 8. PLAY SOUNDS IN SEQUENCE
// ======================================

function playSequence(...keys) {

    keys.forEach(function(key, index) {

        setTimeout(function() {

            playSound(key);

        }, index * 300);

    });

}


// Example:
// playSequence("w", "a", "s", "d");


// ======================================
// 9. ADD NEW DRUM
// SPREAD OPERATOR
// ======================================

function addDrum(soundMap, key, file) {

    return {

        ...soundMap,

        [key]: file

    };

}


// Example:

let extendedMap = addDrum(
    soundMap,
    "m",
    "./sounds/tom-1.mp3"
);


// ======================================
// 10. SHALLOW COPY
// ======================================

let original = {
    w: {
        file: "./sounds/tom-1.mp3",
        volume: 1
    }
};

let shallowCopy = { ...original };


// ======================================
// 11. DEEP COPY
// ======================================

function deepCopy(obj) {

    return JSON.parse(JSON.stringify(obj));

}

let copiedObject = deepCopy(original);


// ======================================
// 12. CONSOLE OUTPUT
// ======================================

console.log("Drum Kit Loaded Successfully!");

console.log("Sound Map:", soundMap);

console.log("Extended Map:", extendedMap);
