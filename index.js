const menuBtn = document.querySelector(".menu-btn");
const navbar = document.getElementById("navbar");
const icon = menuBtn.querySelector("i");

menuBtn.onclick = () => {
    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
};

const videos = [
    "video1.mp4",
    "video2.mp4",
    "video3.mp4",
    "video4.mp4"
];

const heroVideo = document.getElementById("heroVideo");
const source = heroVideo.querySelector("source");

let index = 0;

function changeVideo(){

    heroVideo.style.opacity = 0;

    setTimeout(()=>{

        index = (index + 1) % videos.length;

        source.src = videos[index];

        heroVideo.load();

        heroVideo.onloadeddata = () => {

            heroVideo.play();

            heroVideo.style.opacity = 1;

        };

    },600);

}

setInterval(changeVideo,15000);



 
document.addEventListener("DOMContentLoaded", () => {

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

      faqItems.forEach((el) => {
        if (el !== item) el.classList.remove("active");
      });

      item.classList.toggle("active");
    });

  });

});

function showTab(tabId, btn){

    // Remove active button
    document.querySelectorAll(".tab-btn").forEach(function(button){
        button.classList.remove("active");
    });

    btn.classList.add("active");

    // Hide all cards
    document.querySelectorAll(".approach-card").forEach(function(card){
        card.classList.remove("active-card");
    });

    // Show selected card
    document.getElementById(tabId).classList.add("active-card");

}


 