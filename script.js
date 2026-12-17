// =====================================
// 1. Welkomstbericht op de homepagina
// =====================================

const isHomePage =
    window.location.pathname === "/" ||
    window.location.pathname.endsWith("/") ||
    window.location.pathname.endsWith("/index.html");

const greetingPopupShown = sessionStorage.getItem("greetingPopupShown");

if (isHomePage && greetingPopupShown === null) {
    const currentHours = new Date().getHours();
    let greeting;

    if (currentHours >= 6 && currentHours < 12) {
        greeting = "Goedemorgen, welkom op mijn portfolio!";
    } else if (currentHours >= 12 && currentHours < 18) {
        greeting = "Goedemiddag, welkom op mijn portfolio!";
    } else if (currentHours >= 18 && currentHours < 22) {
        greeting = "Goedenavond, welkom op mijn portfolio!";
    } else {
        greeting = "Goedenacht, welkom op mijn portfolio!";
    }

    alert(greeting);
    sessionStorage.setItem("greetingPopupShown", "displayed");
}


// =====================================
// 2. Cookie toestemming
// =====================================

// We gebruiken een cookie om een geaccepteerde keuze één jaar te onthouden.
// Bij weigeren wordt de vraag pas bij een nieuw browsersessie opnieuw getoond.

const consentCookieName = "portfolioCookieConsent";
const cookieWasAccepted = document.cookie
    .split("; ")
    .some(cookie => cookie === `${consentCookieName}=accepted`);

const declinedThisSession =
    sessionStorage.getItem("portfolioCookieDeclined") === "true";

if (cookieWasAccepted) {
    console.log("De gebruiker heeft de cookie popup geaccepteerd!");
} else if (!declinedThisSession) {
    const cookiesAccepted = confirm(
        "Deze website gebruikt cookies. Wil je cookies accepteren?"
    );

    if (cookiesAccepted) {
        // De acceptatie wordt één jaar bewaard.
        document.cookie =
            `${consentCookieName}=accepted; max-age=31536000; path=/; SameSite=Lax`;

        sessionStorage.removeItem("portfolioCookieDeclined");
        console.log("De gebruiker heeft de cookie popup geaccepteerd!");
    } else {
        // We bewaren een weigering alleen voor deze browsersessie.
        sessionStorage.setItem("portfolioCookieDeclined", "true");
        console.log("De gebruiker heeft de cookies geweigerd.");
    }
}


// =====================================
// 3. Light mode en dark mode
// =====================================

const darkModeButton = document.getElementById("darkModeToggle");
const savedTheme = localStorage.getItem("portfolioTheme");

// Herstel de eerder gekozen weergave.
if (savedTheme === "dark") {
    document.body.setAttribute("data-theme", "dark");
}

if (darkModeButton) {
    darkModeButton.textContent =
        document.body.getAttribute("data-theme") === "dark"
            ? "Light Mode"
            : "Dark Mode";

    darkModeButton.addEventListener("click", function() {
        const darkModeIsActive =
            document.body.getAttribute("data-theme") === "dark";

        if (darkModeIsActive) {
            document.body.removeAttribute("data-theme");
            localStorage.setItem("portfolioTheme", "light");
            darkModeButton.textContent = "Dark Mode";
            console.log("Light mode is geactiveerd.");
        } else {
            document.body.setAttribute("data-theme", "dark");
            localStorage.setItem("portfolioTheme", "dark");
            darkModeButton.textContent = "Light Mode";
            console.log("Dark mode is geactiveerd.");
        }
    });
}


// =====================================
// 4. Hover effect op de profielfoto
// =====================================

const profileImage = document.getElementById("profileImage");

if (profileImage) {
    profileImage.addEventListener("mouseover", function() {
        console.log("De gebruiker beweegt over de profielfoto.");
    });
}


// =====================================
// 5. Hamburger menu voor mobiele schermen
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", function() {
        const menuIsOpen = navbar.classList.toggle("active");

        menuToggle.textContent = menuIsOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(menuIsOpen));
        menuToggle.setAttribute(
            "aria-label",
            menuIsOpen ? "Close menu" : "Open menu"
        );

        console.log(menuIsOpen ? "Navigatiemenu geopend." : "Navigatiemenu gesloten.");
    });

    // Sluit het mobiele menu nadat een pagina-link is gekozen.
    navbar.querySelectorAll("a").forEach(function(link) {
        link.addEventListener("click", function() {
            navbar.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");
        });
    });
}




const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

if (daysElement && hoursElement && minutesElement && secondsElement) {
    // Deadline: 17 december 2026 om 00:00 Nederlandse wintertijd.
    const deadline = new Date("2026-12-17T00:00:00+01:00").getTime();
    let countdownTimer;

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = deadline - now;

        if (distance <= 0) {
            daysElement.textContent = "0";
            hoursElement.textContent = "0";
            minutesElement.textContent = "0";
            secondsElement.textContent = "0";

            clearInterval(countdownTimer);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
            (distance % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        daysElement.textContent = days;
        hoursElement.textContent = hours;
        minutesElement.textContent = minutes;
        secondsElement.textContent = seconds;
    }

    updateCountdown();
    countdownTimer = setInterval(updateCountdown, 1000);
}
