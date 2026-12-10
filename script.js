
const sorcier = document.querySelector("#sorcier");
const menu = document.querySelector("#menu");

if (sorcier && menu) {
    sorcier.addEventListener("click", function () {
        menu.classList.toggle("ouverte");

        if (menu.classList.contains("ouverte")) {
            sorcier.setAttribute("aria-expanded", "true");
        }
        else {
            sorcier.setAttribute("aria-expanded", "false");
        }
    });
}
