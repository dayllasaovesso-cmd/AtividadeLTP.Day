import Intervalo from "./Intervalo"

const inter = new Intervalo(1, 10)

console.log("5 está no intervalo:", inter.contem(5))
console.log("15 está no intervalo:", inter.contem(15))