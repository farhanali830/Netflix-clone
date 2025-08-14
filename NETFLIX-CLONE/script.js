document.addEventListener("DOMContentLoaded", () => {
    const faqBoxes = document.querySelectorAll(".faqbox");

    faqBoxes.forEach((box) => {
        box.addEventListener("click", () => {
            // Close other open FAQs
            faqBoxes.forEach(b => {
                if (b !== box) b.classList.remove("active");
            });

            // Toggle current one
            box.classList.toggle("active");
        });
    });
});

const slider = document.getElementById("slider");
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

let scrollAmount = 0;
const cardWidth = 210; // card width + margin

rightBtn.addEventListener("click", () => {
  if (scrollAmount < (slider.scrollWidth - slider.clientWidth)) {
    scrollAmount += cardWidth * 3; // slide 3 cards
    slider.style.transform = `translateX(-${scrollAmount}px)`;
  }
});

leftBtn.addEventListener("click", () => {
  if (scrollAmount > 0) {
    scrollAmount -= cardWidth * 3;
    slider.style.transform = `translateX(-${scrollAmount}px)`;
  }
});

