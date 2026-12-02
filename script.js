const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "🌙 Dark Mode";
    } else {
        themeButton.textContent = "☀️ Light Mode";
    }
});

// MOBILE MENU

const menuButton = document.getElementById("menu-toggle");
const navMenu = document.querySelector("nav ul");

menuButton.type = "button";
menuButton.setAttribute("aria-label", "Buka menu navigasi");
menuButton.setAttribute("aria-expanded", "false");

function setMenuOpen(isOpen) {
    navMenu.classList.toggle("active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
}

menuButton.addEventListener("click", function() {
    setMenuOpen(!navMenu.classList.contains("active"));
});

navMenu.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        setMenuOpen(false);
    });
});