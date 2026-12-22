
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

// Mobile navigation
menu.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("active");

    menu.textContent = isOpen ? "✕" : "☰";

    menu.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a link
document.querySelectorAll("#nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        menu.textContent = "☰";

        menu.setAttribute("aria-expanded", "false");

    });

});

// Automatic copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();
