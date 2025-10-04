// =========== وضع ليلي/صباحي ===========
const themeToggle = document.getElementById("themeToggle");
themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

// =========== سلايدر الصور (تأثير بوابة النجوم) ===========
let slideIndex = 0;
let slides = [];

function showSlide(index) {
  if (!slides.length) return;
  const totalSlides = slides.length;

  // تصحيح الفهرس
  if (index >= totalSlides) slideIndex = 0;
  if (index < 0) slideIndex = totalSlides - 1;

  // إزالة active من الكل
  slides.forEach(slide => slide.classList.remove("active"));

  // تفعيل الصورة الحالية
  slides[slideIndex].classList.add("active");
}

document.getElementById("nextBtn")?.addEventListener("click", () => {
  slideIndex++;
  showSlide(slideIndex);
});

document.getElementById("prevBtn")?.addEventListener("click", () => {
  slideIndex--;
  showSlide(slideIndex);
});

// تغيير تلقائي كل 5 ثواني
setInterval(() => {
  slideIndex++;
  showSlide(slideIndex);
}, 5000);

// =========== تحميل الصور من images.json ===========
async function loadImages() {
  try {
    const response = await fetch("images.json");
    const images = await response.json();

    const slidesContainer = document.getElementById("slidesContainer");
    slidesContainer.innerHTML = ""; // تفريغ القديم

    images.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      if (i === 0) img.classList.add("active"); // أول صورة مفعلة
      slidesContainer.appendChild(img);
    });

    slides = document.querySelectorAll("#slidesContainer img");
    slideIndex = 0;
    showSlide(slideIndex);
  } catch (error) {
    console.error("خطأ في تحميل الصور:", error);
  }
}

loadImages();
