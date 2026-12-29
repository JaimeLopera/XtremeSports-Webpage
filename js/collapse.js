const button = document.querySelector(".nav-bar");
const menu = document.querySelector("#main-menu");

function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    button.setAttribute("aria-expanded", open);
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

button.addEventListener("click", () => {
    setMenu(!document.body.classList.contains("menu-open"));
});

menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
        setMenu(false);
        button.focus();
    }
});
