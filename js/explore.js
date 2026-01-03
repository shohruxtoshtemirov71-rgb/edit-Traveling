const exploreBtn = document.getElementById("exploreBtn");
const exploreModal = document.getElementById("exploreModal");
const closeExplore = document.getElementById("closeExplore");

exploreBtn.addEventListener("click", () => {
    exploreModal.classList.add("active");
});

closeExplore.addEventListener("click", () => {
    exploreModal.classList.remove("active");
});

exploreModal.addEventListener("click", (e) => {
    if (e.target === exploreModal) {
        exploreModal.classList.remove("active");
    }
});

const exploreLinks = document.querySelectorAll(".explore-links a");

exploreLinks.forEach(link => {
    link.addEventListener("click", () => {
        exploreModal.classList.remove("active");
    });
});