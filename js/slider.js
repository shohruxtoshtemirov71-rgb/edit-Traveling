const sliders = document.querySelectorAll(".slider");

sliders.forEach((slider, sliderIndex) => {
    let images = [];

    if (sliderIndex === 0) {
        images = [
            "img/paris.jpg",
            "img/parisv2.jpg",
            "img/parisv3.jpg"
        ];
    } else if (sliderIndex === 1) {
        images = [
            "img/pamukkale_30.jpg",
            "img/pamukkale_56.jpg",
            "img/pamukkale_72.jpg"
        ];
    } else if (sliderIndex === 2) {
        images = [
            "img/america.jpg",
            "img/america.webp",
            "img/americav2.jpg"
        ];
    }

    let index = 0;
    const img = slider.querySelector(".slider-img");
    const next = slider.querySelector(".next");
    const prev = slider.querySelector(".prev");

    // 🔥 DASTLABKI PRELOAD
    preloadNext();

    next.addEventListener("click", () => {
        index++;
        if (index >= images.length) index = 0;
        img.src = images[index];
        preloadNext(); // 🔥 KEYINGI RASMNI PRELOAD
    });

    prev.addEventListener("click", () => {
        index--;
        if (index < 0) index = images.length - 1;
        img.src = images[index];
        preloadNext(); // 🔥
    });

    function preloadNext() {
        const preload = new Image();
        preload.src = images[index + 1] || images[0];
    }

    // Tanlanish va overlay uchun
    img.addEventListener("mousedown", (e) => e.preventDefault());
    img.addEventListener("click", () => {
        overlayImg.src = img.src;
        overlay.classList.add("active");
    });
});

// overlay yaratish
const overlay = document.createElement("div");
overlay.className = "fullscreen-overlay";

const overlayImg = document.createElement("img");
overlay.appendChild(overlayImg);
document.body.appendChild(overlay);

overlay.addEventListener("click", () => {
    overlay.classList.remove("active");
});
