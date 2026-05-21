let modal = document.querySelector(".modal-box");
let closeButton = document.querySelector(".modal-box-button");
let showButton = document.querySelector(".modal-button");
let overlay = document.querySelector(".modal-overlay");
function controlToggle() {
    modal.classList.toggle("active");
    showButton.classList.toggle("active");
    overlay.classList.toggle("active");
}
showButton.addEventListener("click", controlToggle);
closeButton.addEventListener("click", controlToggle);
overlay.addEventListener("click", controlToggle)