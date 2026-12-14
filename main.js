// Grab the elements I need from the DOM
const spellArea = document.getElementById("spellArea");
const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const ingredientsList = document.getElementById("ingredientsList");

let countdownTimer = null;

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

// Picks a random li from the ingredients list and returns its text
function getRandomIngredient() {
    const ingredients = ingredientsList.querySelectorAll("li");
    const randomIndex = Math.floor(Math.random() * ingredients.length);
    return ingredients[randomIndex].textContent;
}

// Runs a 3-2-1 countdown, then shows the spell
function generateSpell() {
    // Stop any countdown already running and block extra clicks
    clearInterval(countdownTimer);
    generateButton.disabled = true;

    let count = 3;
    spellArea.textContent = count;

    countdownTimer = setInterval(function () {
        count--;

        if (count > 0) {
            spellArea.textContent = count;
        } else {
            clearInterval(countdownTimer);
            spellArea.textContent = getRandomIngredient();
            spellArea.style.backgroundColor = getRandomColor();
            generateButton.disabled = false;
        }
    }, 1000);
}

// Clears the spell area and returns it to its default state
function resetSpell() {
    clearInterval(countdownTimer);
    spellArea.textContent = "";
    spellArea.style.backgroundColor = "";
    generateButton.disabled = false;
}

// Event listeners
generateButton.addEventListener("click", generateSpell);
resetButton.addEventListener("click", resetSpell);
