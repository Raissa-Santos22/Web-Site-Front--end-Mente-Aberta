const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show'); 
});

var botoesDuvida = document.getElementsByClassName("botao-duvida");

for (var i = 0; i < botoesDuvida.length; i++) {
    botoesDuvida[i].addEventListener("click", function() {
        this.classList.toggle("active");
        
        var icone = this.querySelector(".icone");
        if (this.classList.contains("active")) {
            icone.textContent = "-"; 
        } else {
            icone.textContent = "+"; 
        }
    });
}