const div1 = document.querySelector("#div1");
const div1Hoov = document.querySelector("#div1-hoov");

const div2 = document.querySelector("#div2");
const div2Hoov = document.querySelector("#div2-hoov");

const div3 = document.querySelector("#div3");
const div3Hoov = document.querySelector("#div3-hoov");

div1.addEventListener("mouseenter",  () => {
    div1.style.display = "none";
    div1Hoov.style.display = "block";
});

div1Hoov.addEventListener("mouseout", () => {
    div1.style.display = "block";
    div1Hoov.style.display = "none";
});

div2.addEventListener("mouseenter",  () => {
    div2.style.display = "none";
    div2Hoov.style.display = "block";
});

div2Hoov.addEventListener("mouseout", () => {
    div2.style.display = "block";
    div2Hoov.style.display = "none";
});

div3.addEventListener("mouseenter",  () => {
    div3.style.display = "none";
    div3Hoov.style.display = "block";
});

div3Hoov.addEventListener("mouseout", () => {
    div3.style.display = "block";
    div3Hoov.style.display = "none";
    
});



// slide js


let currentIndex = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.insidediv');
    if (index >= 0 && index < slides.length){
        currentIndex = index;
    }

    const offset = -currentIndex * 100;
    document.querySelector('.stunningpage').style.transform = `translateX(${offset}%)`;

    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentIndex);
    });
}

function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}

showSlide(currentIndex);







const bloomberg = document.querySelector(".bloomberg");

bloomberg.addEventListener("click", () => {
    window.open("https://www.bloomberg.com/features/2024-tech-ones-to-watch/?embedded-checkout=true", "_blank")
});

const forbes = document.querySelector(".forbes");

forbes.addEventListener("click", () => {
    window.open("https://www.forbes.com/lists/ai50/?sh=766746d8290f", "_blank");
});

const inc = document.querySelector(".inc");

inc.addEventListener("click", () => {
    window.open("https://www.inc.com/ben-sherry/how-this-26-year-old-first-time-founder-raised-55-million-for-her-ai-startup.html", "_blank");
});

const adobe = document.querySelector(".adobe");

adobe.addEventListener("click", () => {
    window.open("https://blog.adobe.com/en/publish/2024/04/15/choice-generative-ai-models-advances-firefly", "_blank");
});

const forbe = document.querySelector(".forbe");

forbe.addEventListener("click", () => {
    window.open("https://www.forbes.com/lists/ai50/?sh=766746d8290f", "_blank");
});

const venturebeat = document.querySelector(".venturebeat");

venturebeat.addEventListener("click", () => {
    window.open("https://venturebeat.com/ai/pika-labs-text-to-video-ai-platform-opens-to-all-heres-how-to-use-it/", "_blank");
});

const theinformation = document.querySelector(".theinformation");

theinformation.addEventListener("click", () => {
    window.open("https://www.theinformation.com/projects/the-information-50-2023", "_blank");
});

const twitter = document.querySelector(".twitter");

twitter.addEventListener("click", () => {
    window.open("https://x.com/pika_labs/status/1729510078959497562?s=20", "_blank");
});

const pikaresearch = document.querySelector(".pikaresearch");

pikaresearch.addEventListener("click", () => {
    window.open("https://arxiv.org/abs/2311.17082", "_blank");
});






