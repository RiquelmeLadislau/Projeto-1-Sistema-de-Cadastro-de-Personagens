class Class {
    #pontosDeVida
    constructor(nome, classe, pontosDeVida) {
        this.nome = nome
        this.classe = classe
        this.#pontosDeVida = pontosDeVida
    }
    mostrarInfo() {
        console.log(`
            Nome: ${this.nome}, ⚡
            Classe: ${this.classe}, ⚔️
            Pontos de Vida: ${this.#pontosDeVida} ❤️
        `)
    }
    ataque(ataque) {
        if (ataque > 0) {
            console.log(`${this.nome} ataca com sua arma! e causa ${ataque} de dano!`)
        } else {
            console.log(`${this.nome} não consegue atacar, pois o ataque é inválido!`)
        }
    }
}
module.exports = Class