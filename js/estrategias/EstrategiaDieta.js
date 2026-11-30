class EstrategiaDieta {
    constructor() {
        if (new.target === EstrategiaDieta) {
            throw new TypeError('EstrategiaDieta é abstrata e não pode ser instanciada diretamente.');
        }
    }

    get nome() {
        throw new Error(`${this.constructor.name} precisa implementar "nome".`);
    }

    get descricao() {
        throw new Error(`${this.constructor.name} precisa implementar "descricao".`);
    }

    calcularCalorias(perfil) {
        throw new Error(`${this.constructor.name} precisa implementar "calcularCalorias()".`);
    }
}
