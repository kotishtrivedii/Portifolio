// ================================
// CARD TOGGLE (Only One Open)
// ================================
function toggleCard(card) {
    const allCards = document.querySelectorAll(".card");

    allCards.forEach(c => {
        if (c !== card) {
            c.classList.remove("active");
        }
    });

    card.classList.toggle("active");
}


// ================================
// SMOOTH SCROLL FOR NAVBAR
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});