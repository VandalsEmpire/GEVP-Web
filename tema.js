const temaChave = 'vale-dos-pomares-tema';
const temas = ['sistema', 'claro', 'escuro'];
let temaSelecionado = 'sistema';
try {
  const temaSalvo = localStorage.getItem(temaChave);
  if (temas.includes(temaSalvo)) temaSelecionado = temaSalvo;
} catch {
  // O seletor continua funcionando quando o navegador bloqueia o armazenamento.
}
document.documentElement.dataset.tema = temaSelecionado;

document.addEventListener('DOMContentLoaded', () => {
  const seletor = document.querySelector('#tema');
  seletor.value = temaSelecionado;
  seletor.addEventListener('change', () => {
    document.documentElement.dataset.tema = seletor.value;
    try {
      localStorage.setItem(temaChave, seletor.value);
    } catch {
      // A preferência vale para esta página mesmo sem armazenamento.
    }
  });
});
