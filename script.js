const sorcier = document.querySelector("#sorcier");
const menu = document.querySelector("#menu");

sorcier.addEventListener("click", () => {
    menu.classList.toggle("ouverte");
});