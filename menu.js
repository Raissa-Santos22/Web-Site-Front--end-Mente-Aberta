// Elementos do menu
const botaoMenu = document.getElementById('botao-menu');
const menuLateral = document.getElementById('menu-lateral');
const fecharMenu = document.getElementById('fechar-menu');

// Abrir menu
botaoMenu.addEventListener('click', () => {
  menuLateral.classList.remove('fechado');
  menuLateral.classList.add('aberto');
});

// Fechar menu
fecharMenu.addEventListener('click', () => {
  menuLateral.classList.remove('aberto');
  menuLateral.classList.add('fechado');
});