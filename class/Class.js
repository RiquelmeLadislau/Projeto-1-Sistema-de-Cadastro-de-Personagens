class Class {
    constructor(nome, classe, pontosDeVida) {
        this.nome = nome
        this.classe = classe
        this._pontosDeVida = pontosDeVida
    }
    mostrarInfo() {
        console.log(`
            Nome: ${this.nome}, ⚡
            Classe: ${this.classe}, ⚔️
            Pontos de Vida: ${this._pontosDeVida} ❤️
        `)
    }
    ataque() {
        console.log(`${this.nome} ataca com um força monstruosa!`)
    }
}
module.exports = Class