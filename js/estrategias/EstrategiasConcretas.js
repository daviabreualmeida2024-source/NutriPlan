class EstrategiaCutting extends EstrategiaDieta {
    static DEFICIT = 0.20;

    get nome() { return 'Cutting'; }
    get descricao() { return 'Déficit calórico de 20% para perda de gordura.'; }

    calcularCalorias(perfil) {
        const alvo = perfil.calcularGastoTotal() * (1 - EstrategiaCutting.DEFICIT);

        return Math.max(alvo, perfil.taxaMetabolicaBasal);
    }
}

class EstrategiaManutencao extends EstrategiaDieta {
    get nome() { return 'Manutenção'; }
    get descricao() { return 'Calorias iguais ao gasto total para manter o peso.'; }

    calcularCalorias(perfil) {
        return perfil.calcularGastoTotal();
    }
}

class EstrategiaBulking extends EstrategiaDieta {
    static SUPERAVIT = 0.12;

    get nome() { return 'Bulking'; }
    get descricao() { return 'Superávit calórico de 12% para ganho de massa muscular.'; }

    calcularCalorias(perfil) {
        return perfil.calcularGastoTotal() * (1 + EstrategiaBulking.SUPERAVIT);
    }
}
