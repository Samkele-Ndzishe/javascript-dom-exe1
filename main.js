// All elements I need from the DOM
const spellArea = document.getElementById("spellArea");
const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const ingredientsList = document.getElementById("ingredientsList");

let countdownTimer;
// Runs 3-2-1 countdown
function generateSpell() {
    // stop any countdown that already running and block extra clicks
    clearInterval(countdownTimer);
    generateButton.disabled = true;

    let count = 3;
    spellArea.textContent = count;

    countdownTimer = setInterval(function () {
        count--;

        if (count > 0) {
            spellArea.textContent = count;
            return;
        }

        clearInterval(countdownTimer);

        const ingredients = ingredientsList.querySelectorAll("li");
        const randomIndex = Math.floor(Math.random() * ingredients.length);

        spellArea.textContent = ingredients[randomIndex].textContent;
        spellArea.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 75%)`;
        generateButton.disabled = false;
    }, 1000);
}
// Clears the spell area 
function resetSpell() {
    clearInterval(countdownTimer);
    spellArea.textContent = "";
    spellArea.style.backgroundColor = "";
    generateButton.disabled = false;
}
// Events Listeners
generateButton.addEventListener("click", generateSpell);
resetButton.addEventListener("click", resetSpell);
