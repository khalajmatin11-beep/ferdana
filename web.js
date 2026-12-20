
const startButton = document.querySelector(".start-course-button");
const learningPath = document.querySelector("#learning-path");

if (startButton && learningPath) {
    startButton.addEventListener("click", function() {
        learningPath.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}

const lessonCards = document.querySelectorAll(".lesson-card");

lessonCards.forEach(function(card) {
    card.addEventListener("click", function() {
        lessonCards.forEach(function(item) {
            item.classList.remove("active");
        });

        card.classList.add("active");
    });
});
