
function openImage(image) {
    const viewer = document.getElementById("imageViewer");
    const expanded = document.getElementById("expandedImage");

    expanded.src = image.src;
    viewer.classList.add("active");
}

function closeImage() {
    const viewer = document.getElementById("imageViewer");

    viewer.classList.remove("active");
}

// Close with Escape key

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeImage();
    }
});

function updateComparison(slider) {

    const container = slider.closest(".comparison-container");

    const beforeImage = container.querySelector(".comparison-before");

    const divider = container.querySelector(".comparison-divider");

    const value = slider.value;

    beforeImage.style.clipPath =
        `inset(0 ${100 - value}% 0 0)`;

    divider.style.left = value + "%";
}
