window.onload = function(){
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);

    if(window.location.href.includes("home.html")){
        alert("Welcome to my page!")
    }

    document.getElementById("year").textContent = new Date().getFullYear();
}

function setTheme(themeName){
    const body = document.body;
    body.classList.remove("theme-light", "theme-dark", "theme-blue");
    body.classList.add("theme-" + themeName);
    localStorage.setItem("theme", themeName); 
}

const links = document.querySelectorAll(".nav-link");
links.forEach(link => {
    if (link.href === window.location.href) {
        link.style.fontWeight = "bold";
        link.style.borderBottom = "2px solid blue";
    }
});

const lightButton = document.getElementById("themeLight");
const darkButton = document.getElementById("themeDark");
const blueButton = document.getElementById("themeBlue");

if (lightButton) lightButton.addEventListener("click", () => setTheme("light"));
if (darkButton) darkButton.addEventListener("click", () => setTheme("dark"));
if (blueButton) blueButton.addEventListener("click", () => setTheme("blue"));

const musicButton = document.getElementById("musicButton");
const audio = document.getElementById("music");

if(musicButton && audio){
    musicButton.addEventListener("click", function(){
        if(audio.paused){
            audio.play();
            musicButton.textContent = "Pause Music";
        } else {
            audio.pause();
            musicButton.textContent = "Play Music";
        }
    });
}

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("active");
    });
}