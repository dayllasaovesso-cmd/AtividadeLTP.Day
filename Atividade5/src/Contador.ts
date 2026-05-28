export default class Contador {

    valor: number

    constructor() {
        this.valor = 0
    }

    incrementar() {
        this.valor++
    }

    mostrar() {
        console.log("Valor atual:", this.valor)
    }

}