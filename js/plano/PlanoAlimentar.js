class PlanoAlimentar {
    static DIVISAO_DIARIA = Object.freeze([
        ['Café da manhã', 0.25],
        ['Almoço', 0.35],
        ['Lanche', 0.15],
        ['Jantar', 0.25],
    ]);

    #perfil;
    #estrategia;
    #refeicoes = [];

    constructor(perfil, estrategia, ClasseRefeicao) {
        this.definirPerfil(perfil);
        this.definirEstrategia(estrategia);
        this.definirTipoRefeicao(ClasseRefeicao);
    }

    get perfil() { return this.#perfil; }
    get estrategia() { return this.#estrategia; }

    definirPerfil(perfil) {
        if (!(perfil instanceof PerfilNutricional)) {
            throw new TypeError('O plano precisa de um PerfilNutricional válido.');
        }
        this.#perfil = perfil;
    }

    definirEstrategia(estrategia) {
        if (!(estrategia instanceof EstrategiaDieta)) {
            throw new TypeError('A estratégia precisa estender EstrategiaDieta.');
        }
        this.#estrategia = estrategia;
    }

    definirTipoRefeicao(ClasseRefeicao) {
        if (!(ClasseRefeicao.prototype instanceof Refeicao)) {
            throw new TypeError('O tipo de refeição precisa estender Refeicao.');
        }
        this.#refeicoes = PlanoAlimentar.DIVISAO_DIARIA.map(
            ([nome, percentual]) => new ClasseRefeicao(nome, percentual)
        );
    }

    gerar() {
        const caloriasDiarias = this.#estrategia.calcularCalorias(this.#perfil);

        const refeicoes = this.#refeicoes.map((refeicao) => ({
            nome: refeicao.nome,
            tipo: refeicao.tipo,
            calorias: refeicao.caloriasDaRefeicao(caloriasDiarias),
            macros: refeicao.calcularMacros(caloriasDiarias),
            alimentos: refeicao.sugerirAlimentos(),
        }));

        const totais = refeicoes.reduce(
            (acc, r) => ({
                proteina: acc.proteina + r.macros.proteina,
                carboidrato: acc.carboidrato + r.macros.carboidrato,
                gordura: acc.gordura + r.macros.gordura,
            }),
            { proteina: 0, carboidrato: 0, gordura: 0 }
        );

        return {
            estrategia: this.#estrategia.nome,
            descricaoEstrategia: this.#estrategia.descricao,
            tmb: this.#perfil.taxaMetabolicaBasal,
            gastoTotal: this.#perfil.calcularGastoTotal(),
            imc: this.#perfil.calcularIMC(),
            caloriasDiarias,
            totais,
            refeicoes,
        };
    }
}
