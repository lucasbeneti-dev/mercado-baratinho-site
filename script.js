// Busca: filtra as ofertas pelo nome
const campo = document.querySelector('.busca input');
const botao = document.querySelector('.btn-busca');
const ofertas = document.querySelectorAll('.card-oferta');
const aviso = document.getElementById('sem-resultado');

// ignora acentos e maiúsculas: "cafe" encontra "Café"
const limpar = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

function filtrar() {
    const termo = limpar(campo.value);
    let achou = 0;
    ofertas.forEach((card) => {
        const combina = limpar(card.querySelector('h3').textContent).includes(termo);
        card.hidden = !combina;
        if (combina) achou++;
    });
    aviso.hidden = achou > 0;
}

function buscar() {
    filtrar();
    document.getElementById('ofertas').scrollIntoView();
}

botao.addEventListener('click', buscar);
campo.addEventListener('keydown', (e) => { if (e.key === 'Enter') buscar(); });
campo.addEventListener('input', filtrar);

// Carrinho: conta quantos itens foram adicionados
const contador = document.getElementById('contador');
let total = 0;

document.querySelectorAll('.btn-card').forEach((btn) => {
    btn.addEventListener('click', () => {
        contador.textContent = ++total;
        btn.textContent = 'Adicionado ✓';
        setTimeout(() => { btn.textContent = 'Adicionar'; }, 1200);
    });
});

// Tela de apresentação: some ao clicar em "Entrar"
const intro = document.getElementById('intro');
const partes = document.querySelectorAll('header, main, footer');
const entrar = document.getElementById('entrar');

partes.forEach((p) => { p.inert = true; });
entrar.focus();

entrar.addEventListener('click', () => {
    partes.forEach((p) => { p.inert = false; });
    intro.classList.add('saindo');
    window.scrollTo({ top: 0, behavior: 'instant' });
});
