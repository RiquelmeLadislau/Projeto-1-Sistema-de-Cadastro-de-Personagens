const Class = require('./class/Class')
const prompt = require('prompt-sync')()


const mago = new Class("Gandalf", "Mago", 100)
const guerreiro = new Class("Conan", "Guerreiro", 150)
const arqueiro = new Class("Legolas", "Arqueiro", 120)


console.log("====================================================")
mago.ataque(100)
mago.mostrarInfo()

console.log("====================================================")

guerreiro.ataque(50)
guerreiro.mostrarInfo()

console.log("====================================================") 

arqueiro.ataque(-1)
arqueiro.mostrarInfo()