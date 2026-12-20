
const courseButtons = document.querySelectorAll(".course-button");

courseButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedCourse = button.dataset.course;

        const coursePages = {
            web: "web.html",
            python: "python.html",
            graphic: "graphic.html"
        };

        const targetPage = coursePages[selectedCourse];

        if (targetPage) {
            window.location.href = targetPage;
        }
    });
});
