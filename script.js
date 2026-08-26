const heart = document.getElementById("heart");
const save = document.getElementById("save");
const toggle = document.getElementById("toggle-button");
const circle = document.getElementById("circle");
const body = document.getElementById("body");

heart.addEventListener("click", () => {
    heart.classList.toggle("heart");
    if (heart.classList.contains("heart")) {
        heart.classList.remove("fa-regular");
        heart.classList.add("fa-solid");
    } else {
        heart.classList.remove("fa-solid");
        heart.classList.add("fa-regular");
    }
});
save.addEventListener("click", () => {
    save.classList.toggle("save");
    if (save.classList.contains("save")) {
        save.classList.remove("fa-regular");
        save.classList.add("fa-solid");
    } else {
        save.classList.remove("fa-solid");
        save.classList.add("fa-regular");
    }
});
circle.addEventListener("click", () => {
    toggle.classList.toggle("dark");
    body.classList.toggle("dark");
});
