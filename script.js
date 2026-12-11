let currentHour= new Date() .getHours();
    if (currentHour>6 && currentHour<12) {
        alert('Goedemorgen, welkom op mijn portfolio');
    } else if (currentHour>=12 && currentHour<18) {
        alert('Goedemiddag, welkom op mijn portfolio');
    } else if(currentHour>=18 && currentHour<24) {
        alert('Goedenavond, welkom op mijn portfolio');
    } 
    else {
        alert('Goedenacht, welkom op mijn portfolio');
    }

const cookiesAlreadyAccepteerd=document.cookie
.split(";")
.some(cookie=>cookie=== "cookiesAccepted=true");
if (cookiesAlreadyAccepteerd){
    console.log("De gebruiker heeft cookies al geaccepteerd.");
} else{
    let cookies =confirm("Deze website gebruikt cookies. Wil je cookies accepteren?");
    if(cookies===true) {
        document.cookie= "cookiesAccepteerd=true; max-age=31536000; path=/; SameSite=lax";
        console.log("Deg gebruiker heeft cookies geaccepteerd");
    } else{
         console.log("De gebruiker heeft cookies geweigerd");
 }
}



const darkModeButton= document.getElementById("darkModeToggle");
darkModeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode"); 

     if (document.body.classList.contains("dark-mode")) {
        darkModeButton.textContent = "Light Mode";
    } else {
        darkModeButton.textContent = "Dark Mode";
    }                   
});

const profileImage= document.getElementById ("profileImage");

if (profileImage) {
    profileImage.addEventListener("mouseover", function() {
        console.log("De gebruiker beweegt over de portfolio.");
    });
} 

//hamburger menu
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function() {
    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuToggle.textContent = "✕";
        menuToggle.setAttribute("aria-expanded", "true");
    } else {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

// Countdown naar de projectdeadline
const deadline = new Date("2026-12-17T00:00:00+01:00").getTime();

const countdownTimer = setInterval(function() {

    const now = new Date().getTime();
    const distance = deadline - now;

    if (distance <= 0) {
        clearInterval(countdownTimer);

        document.getElementById("days").textContent = 0;
        document.getElementById("hours").textContent = 0;
        document.getElementById("minutes").textContent = 0;
        document.getElementById("seconds").textContent = 0;

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}, 1000);
