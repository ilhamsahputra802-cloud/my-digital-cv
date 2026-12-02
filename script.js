// FORMULIR CONTACT ME

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    formMessage.textContent = "Mengirim pesan...";

    try {
        const formData = new FormData(contactForm);
        const response = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData).toString()
        });

        if (!response.ok) {
            throw new Error(`Pengiriman formulir gagal dengan status ${response.status}.`);
        }

        formMessage.textContent = "Pesan berhasil dikirim. Terima kasih sudah menghubungi saya!";
        contactForm.reset();
    } catch (error) {
        console.error("Gagal mengirim formulir kontak:", error);
        formMessage.textContent = "Pesan belum terkirim. Coba lagi atau hubungi saya melalui email.";
    } finally {
        submitButton.disabled = false;
    }
});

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