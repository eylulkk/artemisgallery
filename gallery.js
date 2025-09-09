document.querySelectorAll(".btn-like").forEach(button => {
    button.addEventListener("click", () => {
        const heartIcon = button.querySelector("i");
        // İkonu dolu kalp ve boş kalp arasında geçiş yap
        if (heartIcon.classList.contains("bi-suit-heart")) {
            heartIcon.classList.remove("bi-suit-heart");
            heartIcon.classList.add("bi-suit-heart-fill");
        } else {
            heartIcon.classList.remove("bi-suit-heart-fill");
            heartIcon.classList.add("bi-suit-heart");
        }
    });
});
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const captionText = document.getElementById("caption");
const closeSpan = document.querySelector(".close");


document.querySelectorAll(".btn-view").forEach(button => {
    button.addEventListener("click", () => {
        const img = button.closest(".artwork-image-wrapper").querySelector("img");
        modal.style.display = "block";
        modalImg.src = img.src;
        captionText.innerHTML = img.alt;
    });
});