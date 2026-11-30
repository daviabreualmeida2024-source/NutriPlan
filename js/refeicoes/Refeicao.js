class Refeicao {
    static KCAL_POR_GRAMA = Object.freeze({ proteina: 4, carboidrato: 4, gordura: 9 });

    #nome;
    #percentualDiario;

    constructor(nome, percentualDiario) {
        if (new.target === Refeicao) {
            throw new TypeError('Refeicao é abstrata e não pode ser instanciada diretamente.');
        }
        if (!(percentualDiario > 0 && percentualDiario <= 1)) {
            throw new RangeError('percentualDiario deve estar entre 0 e 1.');
        }
        this.#nome = nome;
        this.#percentualDiario = percentualDiario;
    }

    get nome() { return this.#nome; }
    get percentualDiario() { return this.#percentualDiario; }

    caloriasDaRefeicao(caloriasDiarias) {
        return caloriasDiarias * this.#percentualDiario;
    }

    distribuirCalorias(kcal, { proteina, carboidrato, gordura }) {
        const g = Refeicao.KCAL_POR_GRAMA;
        return {
            proteina: (kcal * proteina) / g.proteina,
            carboidrato: (kcal * carboidrato) / g.carboidrato,
            gordura: (kcal * gordura) / g.gordura,
        };
    }

    get tipo() {
        throw new Error(`${this.constructor.name} precisa implementar "tipo".`);
    }

    calcularMacros(caloriasDiarias) {
        throw new Error(`${this.constructor.name} precisa implementar "calcularMacros()".`);
    }

    sugerirAlimentos() {
        throw new Error(`${this.constructor.name} precisa implementar "sugerirAlimentos()".`);
    }
}
