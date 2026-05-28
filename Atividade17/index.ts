import Investimento from "./Investimento"

const inv = new Investimento(1000, 0.10)

console.log("Juros em 2 anos:", inv.calcularJuros(2))