const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('carouselPrev');
const nextBtn = document.getElementById('carouselNext');
const indicators = document.querySelectorAll('.indicator');

let currentIndex = 0;
const total = slides.length;

function goToSlide(index) {
    slides[currentIndex].classList.remove('active');
    indicators[currentIndex].classList.remove('active');
    currentIndex = index;
    slides[currentIndex].classList.add('active');
    indicators[currentIndex].classList.add('active');
}

function prevSlide() {
    let newIndex;
    if (currentIndex === 0) {
        newIndex = total - 1;
    } else {
        newIndex = currentIndex - 1;
    }
    goToSlide(newIndex);
}

function nextSlide() {
    let newIndex;
    if (currentIndex === total - 1) {
        newIndex = 0;
    } else {
        newIndex = currentIndex + 1;
    }
    goToSlide(newIndex);
}

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

indicators.forEach(function(indicator, index) {
    indicator.addEventListener('click', function() {
        goToSlide(index);
    });
});
