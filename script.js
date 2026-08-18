function direBonjour() {
    alert("Bonjour ! Bienvenue sur mon site !");
}
const formulaire = document.getElementById("contactForm");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Merci ! Votre message a bien été envoyé.");

    formulaire.reset();

});
function ouvrirMenu() {
    const menu = document.getElementById("menu");

    menu.classList.toggle("actif");
}