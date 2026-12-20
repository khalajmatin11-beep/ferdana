
function startLearning() {
    const welcomeText = document.querySelector("#welcome-text");
    const features = document.querySelector(".features");

    if (welcomeText) {
        welcomeText.textContent = "سفر یادگیری تو آغاز شد!";
    }

    if (features) {
        features.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach(function(card) {
    card.addEventListener("click", function() {
        featureCards.forEach(function(item) {
            item.classList.remove("active");
        });

        card.classList.add("active");
    });
});
