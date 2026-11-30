class PerfilNutricional {
    #nome;
    #sexo;
    #idade;
    #peso;
    #altura;
    #nivelAtividade;
    #taxaMetabolicaBasal;

    static FATORES_ATIVIDADE = Object.freeze({
        sedentario: 1.2,
        leve: 1.375,
        moderado: 1.55,
        intenso: 1.725,
        atleta: 1.9,
    });

    constructor({ nome, sexo, idade, peso, altura, nivelAtividade }) {
        this.nome = nome;
        this.sexo = sexo;
        this.idade = idade;
        this.nivelAtividade = nivelAtividade;
        this.atualizarMedidas({ peso, altura });
    }

    static #validarNumero(valor, campo, min, max) {
        const n = Number(valor);
        if (!Number.isFinite(n)) {
            throw new TypeError(`${campo} precisa ser um número.`);
        }
        if (n < min || n > max) {
            throw new RangeError(`${campo} deve estar entre ${min} e ${max} (recebido: ${valor}).`);
        }
        return n;
    }

    #recalcularTMB() {
        if (this.#peso === undefined || this.#altura === undefined || this.#idade === undefined) return;
        const base = 10 * this.#peso + 6.25 * this.#altura - 5 * this.#idade;
        this.#taxaMetabolicaBasal = this.#sexo === 'M' ? base + 5 : base - 161;
    }

    get nome() { return this.#nome; }
    get sexo() { return this.#sexo; }
    get idade() { return this.#idade; }
    get peso() { return this.#peso; }
    get altura() { return this.#altura; }
    get nivelAtividade() { return this.#nivelAtividade; }
    get taxaMetabolicaBasal() { return this.#taxaMetabolicaBasal; }

    set nome(valor) {
        const texto = String(valor ?? '').trim();
        if (texto.length < 2) throw new Error('Nome deve ter pelo menos 2 caracteres.');
        this.#nome = texto;
    }

    set sexo(valor) {
        if (valor !== 'M' && valor !== 'F') throw new Error('Sexo deve ser "M" ou "F".');
        this.#sexo = valor;
        this.#recalcularTMB();
    }

    set idade(valor) {
        this.#idade = Math.round(PerfilNutricional.#validarNumero(valor, 'Idade', 14, 100));
        this.#recalcularTMB();
    }

    set peso(valor) {
        this.#peso = PerfilNutricional.#validarNumero(valor, 'Peso (kg)', 30, 300);
        this.#recalcularTMB();
    }

    set altura(valor) {
        this.#altura = PerfilNutricional.#validarNumero(valor, 'Altura (cm)', 120, 230);
        this.#recalcularTMB();
    }

    set nivelAtividade(valor) {
        if (!(valor in PerfilNutricional.FATORES_ATIVIDADE)) {
            throw new Error(`Nível de atividade inválido: ${valor}.`);
        }
        this.#nivelAtividade = valor;
    }

    atualizarMedidas({ peso, altura }) {
        const novoPeso = PerfilNutricional.#validarNumero(peso, 'Peso (kg)', 30, 300);
        const novaAltura = PerfilNutricional.#validarNumero(altura, 'Altura (cm)', 120, 230);
        this.#peso = novoPeso;
        this.#altura = novaAltura;
        this.#recalcularTMB();
    }

    calcularGastoTotal() {
        const fator = PerfilNutricional.FATORES_ATIVIDADE[this.#nivelAtividade];
        return this.#taxaMetabolicaBasal * fator;
    }

    calcularIMC() {
        const alturaM = this.#altura / 100;
        return this.#peso / (alturaM * alturaM);
    }
}
