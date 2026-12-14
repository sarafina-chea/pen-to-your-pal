// Mobile navigation

let menuButton = document.getElementById("menu-button");
let navigation = document.getElementById("navigation");

if (menuButton && navigation) {

    navigation.classList.add("menu-closed");

    menuButton.addEventListener("click", function() {

        if (menuButton.getAttribute("aria-expanded") == "false") {

            navigation.classList.remove("menu-closed");
            menuButton.setAttribute("aria-expanded", "true");

        } else {

            navigation.classList.add("menu-closed");
            menuButton.setAttribute("aria-expanded", "false");

        }

    });

}


// Random letter prompt generator

let promptButton = document.getElementById("prompt-button");
let letterPrompt = document.getElementById("letter-prompt");

let prompts = [
    "What does your perfect Sunday look like?",
    "What is a childhood memory that always makes you smile?",
    "What are three songs you have been listening to lately?",
    "Describe your favorite place in the world.",
    "What is a tradition you grew up with?",
    "What is something you have always wanted to learn?",
    "What does your ideal day off look like?",
    "What is your favorite meal and why?",
    "What is a small thing that made you happy this week?",
    "What is a book or film you would recommend?",
    "If you could travel anywhere, where would you go?",
    "What is something you are looking forward to?",
    "Describe a typical morning in your life.",
    "What is a hobby you would love to try?",
    "What is your favorite season and why?",
    "What is something interesting about your hometown?",
    "What is a piece of advice you have never forgotten?",
    "What are five little things that bring you joy?",
    "What would you put in a time capsule?",
    "What is something you are proud of accomplishing?",
    "What is a recipe you would love to share?",
    "What is your favorite way to spend a rainy day?",
    "What is something you collect or enjoy collecting?",
    "What is a goal you have for the next year?",
    "What is something you wish more people knew about you?"
];

let currentPrompt = 0;

function generatePrompt() {

    let randomNumber = Math.floor(Math.random() * prompts.length);

    if (randomNumber == currentPrompt) {

        randomNumber = randomNumber + 1;

        if (randomNumber == prompts.length) {
            randomNumber = 0;
        }

    }

    letterPrompt.textContent = prompts[randomNumber];

    currentPrompt = randomNumber;

}

if (promptButton && letterPrompt) {

    promptButton.addEventListener("click", generatePrompt);

}


// Random letter prompt generator
// W3Schools references:
//
// Random number generation:
// https://www.w3schools.com/js/js_random.asp
//
// Arrays and array length:
// https://www.w3schools.com/js/js_arrays.asp
//
// Functions:
// https://www.w3schools.com/js/js_functions.asp
//
// Conditional statements:
// https://www.w3schools.com/js/js_if.asp
//
// Comparison and logical operators:
// https://www.w3schools.com/js/js_comparisons.asp
//
// Selecting HTML elements:
// https://www.w3schools.com/jsref/met_document_getelementbyid.asp
//
// Updating text content:
// https://www.w3schools.com/jsref/prop_node_textcontent.asp
//
// Event listeners:
// https://www.w3schools.com/js/js_htmldom_eventlistener.asp
