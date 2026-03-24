// Default flashcards
let cards = [];

let currentIndex = 0;
let isFlipped = false;

// Load the current card
function loadCard() {
    const front = document.getElementById("front");
    const back = document.getElementById("back");
    const card = document.getElementById("card");
    const counter = document.getElementById("counter");

    // Reset flip
    card.classList.remove("flipped");
    isFlipped = false;

    front.textContent = cards[currentIndex].term;
    back.textContent = cards[currentIndex].definition;
    counter.textContent = `${currentIndex + 1} / ${cards.length}`;
}

// Flip the card
function flipCard() {
    const card = document.getElementById("card");
    card.classList.toggle("flipped");
    isFlipped = !isFlipped;
}

// Go to next card
function nextCard() {
    currentIndex = (currentIndex + 1) % cards.length;
    loadCard();
}

// Go to previous card
function prevCard() {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    loadCard();
}

// Add a new card
function addCard() {
    const term = document.getElementById("newTerm").value.trim();
    const definition = document.getElementById("newDefinition").value.trim();

    if (term === "" || definition === "") {
        alert("Please fill in both the term and definition!");
        return;
    }

    cards.push({ term, definition });

    // Clear inputs
    document.getElementById("newTerm").value = "";
    document.getElementById("newDefinition").value = "";

    // Go to the new card
    currentIndex = cards.length - 1;
    loadCard();
}

// Load the first card on page load
loadCard();