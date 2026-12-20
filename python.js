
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
