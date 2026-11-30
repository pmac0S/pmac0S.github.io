// Preferências de idioma e tema
const raiz = document.documentElement;
const tema = document.querySelector('#tema');
const textos = document.querySelectorAll('[data-en]');
textos.forEach(texto => texto.dataset.pt = texto.textContent);
function ler(chave, padrao) {
    try { return localStorage.getItem(chave) || padrao; } catch { return padrao; }
}
function salvar(chave, valor) {
    try { localStorage.setItem(chave, valor); } catch {}
}
let idioma = ler('idioma', 'pt');
function mudarIdioma(valor) {
    idioma = valor === 'en' ? 'en' : 'pt';
    raiz.lang = idioma === 'en' ? 'en' : 'pt-BR';
    textos.forEach(texto => texto.textContent = texto.dataset[idioma]);
    document.querySelector('#en').setAttribute('aria-pressed', idioma === 'en');
    document.querySelector('#pt').setAttribute('aria-pressed', idioma === 'pt');
    document.querySelector('nav').setAttribute('aria-label', idioma === 'en' ? 'Main navigation' : 'Navegação principal');
    const foto = document.querySelector('.perfil img');
    if (foto) foto.alt = idioma === 'en' ? 'Photo of Pedro Ataide' : 'Foto de Pedro Ataide';
    const bio = document.querySelector('.bio');
    if (bio) bio.setAttribute('aria-label', idioma === 'en' ? 'Professional introduction' : 'Apresentação profissional');
    atualizarTema();
    salvar('idioma', idioma);
}
function atualizarTema() {
    tema.setAttribute('aria-label', idioma === 'en' ? 'Toggle light or dark theme' : 'Alternar tema claro ou escuro');
    tema.setAttribute('aria-pressed', raiz.dataset.tema === 'claro');
}
raiz.dataset.tema = ler('tema', 'escuro');
tema.addEventListener('click', () => {
    raiz.dataset.tema = raiz.dataset.tema === 'claro' ? 'escuro' : 'claro';
    salvar('tema', raiz.dataset.tema);
    atualizarTema();
});
document.querySelector('#en').addEventListener('click', () => mudarIdioma('en'));
document.querySelector('#pt').addEventListener('click', () => mudarIdioma('pt'));
mudarIdioma(idioma);
