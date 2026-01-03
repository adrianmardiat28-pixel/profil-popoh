function downloadCV() {
    alert("CV akan segera tersedia 🚀");
}

// Scroll animation
const elements = document.querySelectorAll(".slide-up");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            el.classList.add("show");
        }
    });
});
