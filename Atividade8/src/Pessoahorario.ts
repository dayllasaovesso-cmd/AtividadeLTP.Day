export default class Pessoa {

    nome: string
    horario: number

    constructor(nome: string, horario: number) {
        this.nome = nome
        this.horario = horario
    }

    saudar(): string {

        if (this.horario < 12) {
            return `Bom dia, ${this.nome}!`
        }

        if (this.horario < 18) {
            return `Boa tarde, ${this.nome}!`
        }

        return `Boa noite, ${this.nome}!`
    }

}