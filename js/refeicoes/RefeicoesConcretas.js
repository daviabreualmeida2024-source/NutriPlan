class RefeicaoPadrao extends Refeicao {
    static PROPORCAO = Object.freeze({ proteina: 0.30, carboidrato: 0.45, gordura: 0.25 });

    static #CARDAPIO = {
        'Café da manhã': ['Pão integral', 'Ovos mexidos', 'Banana', 'Café com leite'],
        'Almoço': ['Arroz', 'Feijão', 'Peito de frango grelhado', 'Salada verde'],
        'Lanche': ['Iogurte natural', 'Aveia', 'Maçã'],
        'Jantar': ['Batata-doce', 'Filé de peixe', 'Legumes no vapor'],
    };

    get tipo() { return 'Padrão'; }

    calcularMacros(caloriasDiarias) {
        return this.distribuirCalorias(this.caloriasDaRefeicao(caloriasDiarias), RefeicaoPadrao.PROPORCAO);
    }

    sugerirAlimentos() {
        return RefeicaoPadrao.#CARDAPIO[this.nome] ?? [];
    }
}

class RefeicaoLowCarb extends Refeicao {
    static PROPORCAO = Object.freeze({ proteina: 0.35, carboidrato: 0.15, gordura: 0.50 });
    static LIMITE_CARBO_G = 30;

    static #CARDAPIO = {
        'Café da manhã': ['Omelete com queijo', 'Abacate', 'Café sem açúcar'],
        'Almoço': ['Carne bovina grelhada', 'Brócolis no azeite', 'Salada de folhas'],
        'Lanche': ['Castanhas', 'Queijo minas', 'Morangos'],
        'Jantar': ['Salmão assado', 'Abobrinha refogada', 'Couve-flor'],
    };

    get tipo() { return 'Low Carb'; }

    calcularMacros(caloriasDiarias) {
        const kcal = this.caloriasDaRefeicao(caloriasDiarias);
        const macros = this.distribuirCalorias(kcal, RefeicaoLowCarb.PROPORCAO);

        if (macros.carboidrato > RefeicaoLowCarb.LIMITE_CARBO_G) {
            const excedenteKcal = (macros.carboidrato - RefeicaoLowCarb.LIMITE_CARBO_G) * Refeicao.KCAL_POR_GRAMA.carboidrato;
            macros.carboidrato = RefeicaoLowCarb.LIMITE_CARBO_G;
            macros.gordura += excedenteKcal / Refeicao.KCAL_POR_GRAMA.gordura;
        }
        return macros;
    }

    sugerirAlimentos() {
        return RefeicaoLowCarb.#CARDAPIO[this.nome] ?? [];
    }
}

class RefeicaoVegana extends Refeicao {
    static PROPORCAO = Object.freeze({ proteina: 0.20, carboidrato: 0.55, gordura: 0.25 });
    static PROTEINA_MINIMA_G = 15;

    static #CARDAPIO = {
        'Café da manhã': ['Tapioca com pasta de amendoim', 'Leite de aveia', 'Mamão'],
        'Almoço': ['Arroz integral', 'Lentilha', 'Tofu grelhado', 'Salada colorida'],
        'Lanche': ['Smoothie de banana com proteína de ervilha', 'Mix de sementes'],
        'Jantar': ['Grão-de-bico refogado', 'Quinoa', 'Legumes assados'],
    };

    get tipo() { return 'Vegana'; }

    calcularMacros(caloriasDiarias) {
        const kcal = this.caloriasDaRefeicao(caloriasDiarias);
        const macros = this.distribuirCalorias(kcal, RefeicaoVegana.PROPORCAO);

        if (macros.proteina < RefeicaoVegana.PROTEINA_MINIMA_G) {
            const faltante = RefeicaoVegana.PROTEINA_MINIMA_G - macros.proteina;
            macros.proteina = RefeicaoVegana.PROTEINA_MINIMA_G;
            macros.carboidrato = Math.max(0, macros.carboidrato - faltante);
        }
        return macros;
    }

    sugerirAlimentos() {
        return RefeicaoVegana.#CARDAPIO[this.nome] ?? [];
    }
}
