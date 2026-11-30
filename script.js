const ESTRATEGIAS = {
    cutting: new EstrategiaCutting(),
    manutencao: new EstrategiaManutencao(),
    bulking: new EstrategiaBulking(),
};

const TIPOS_REFEICAO = {
    padrao: RefeicaoPadrao,
    lowcarb: RefeicaoLowCarb,
    vegana: RefeicaoVegana,
};

let perfil = null;
let plano = null;
let estrategiaAtual = 'manutencao';
let refeicaoAtual = 'padrao';

const $ = (sel) => document.querySelector(sel);
const fmt = (n, casas = 0) => n.toLocaleString('pt-BR', { maximumFractionDigits: casas, minimumFractionDigits: casas });

function faixaIMC(imc) {
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25) return 'Peso normal';
    if (imc < 30) return 'Sobrepeso';
    return 'Obesidade';
}

function renderizar() {
    if (!plano) return;
    const r = plano.gerar();

    $('#vazio').hidden = true;
    $('#plano').hidden = false;

    $('#r-estrategia').textContent = r.estrategia;
    $('#r-dieta').textContent = r.refeicoes[0].tipo;
    $('#r-descricao').textContent = r.descricaoEstrategia;
    $('#r-tmb').textContent = fmt(r.tmb);
    $('#r-get').textContent = fmt(r.gastoTotal);
    $('#r-meta').textContent = fmt(r.caloriasDiarias);
    $('#r-imc').textContent = fmt(r.imc, 1);
    $('#r-imc-faixa').textContent = faixaIMC(r.imc);

    const kcal = {
        proteina: r.totais.proteina * Refeicao.KCAL_POR_GRAMA.proteina,
        carboidrato: r.totais.carboidrato * Refeicao.KCAL_POR_GRAMA.carboidrato,
        gordura: r.totais.gordura * Refeicao.KCAL_POR_GRAMA.gordura,
    };
    const soma = kcal.proteina + kcal.carboidrato + kcal.gordura;
    const nomes = { proteina: 'Proteína', carboidrato: 'Carboidrato', gordura: 'Gordura' };

    $('#r-barra').innerHTML = Object.keys(kcal)
        .map((k) => `<span class="seg-${k}" style="width:${(kcal[k] / soma) * 100}%"></span>`)
        .join('');
    $('#r-legenda').innerHTML = Object.keys(kcal)
        .map((k) => `<li><i class="seg-${k}"></i>${nomes[k]} <strong>${fmt(r.totais[k])} g</strong> <small>${fmt((kcal[k] / soma) * 100)}%</small></li>`)
        .join('');

    $('#r-refeicoes').innerHTML = r.refeicoes
        .map((ref) => `
            <article class="card">
                <header>
                    <h4>${ref.nome}</h4>
                    <span>${fmt(ref.calorias)} kcal</span>
                </header>
                <div class="macros">
                    <div><small>Prot.</small><strong>${fmt(ref.macros.proteina)}g</strong></div>
                    <div><small>Carb.</small><strong>${fmt(ref.macros.carboidrato)}g</strong></div>
                    <div><small>Gord.</small><strong>${fmt(ref.macros.gordura)}g</strong></div>
                </div>
                <ul>${ref.alimentos.map((a) => `<li>${a}</li>`).join('')}</ul>
            </article>`)
        .join('');
}

function marcarAtivo(container, botao) {
    container.querySelectorAll('button').forEach((b) => b.classList.toggle('ativo', b === botao));
}

$('#form-perfil').addEventListener('submit', (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(e.target));
    $('#erro-perfil').textContent = '';

    try {
        if (perfil) {
            perfil.nome = dados.nome;
            perfil.sexo = dados.sexo;
            perfil.idade = dados.idade;
            perfil.nivelAtividade = dados.nivelAtividade;
            perfil.atualizarMedidas({ peso: dados.peso, altura: dados.altura });
        } else {
            perfil = new PerfilNutricional(dados);
            plano = new PlanoAlimentar(perfil, ESTRATEGIAS[estrategiaAtual], TIPOS_REFEICAO[refeicaoAtual]);
        }
        renderizar();
    } catch (erro) {
        $('#erro-perfil').textContent = erro.message;
    }
});

$('#seletor-estrategia').addEventListener('click', (e) => {
    const botao = e.target.closest('button[data-estrategia]');
    if (!botao) return;
    estrategiaAtual = botao.dataset.estrategia;
    marcarAtivo(e.currentTarget, botao);

    if (plano) {
        const estrategia = ESTRATEGIAS[estrategiaAtual];
        plano.definirEstrategia(estrategia);
        renderizar();
    }
});

$('#seletor-refeicao').addEventListener('click', (e) => {
    const botao = e.target.closest('button[data-refeicao]');
    if (!botao) return;
    refeicaoAtual = botao.dataset.refeicao;
    marcarAtivo(e.currentTarget, botao);

    if (plano) {
        const Classe = TIPOS_REFEICAO[refeicaoAtual];
        plano.definirTipoRefeicao(Classe);
        renderizar();
    }
});
