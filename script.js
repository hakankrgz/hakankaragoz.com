const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".site-nav");

const setMenu = (open) => {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Kapat" : "Menü";
  nav.classList.toggle("is-open", open);
};

menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenu(false);
    menuButton.focus();
  }
});

document.querySelector("[data-year]").textContent = new Date().getFullYear();
