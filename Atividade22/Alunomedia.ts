export default class Aluno {

    nome: string

    constructor(nome: string) {
        this.nome = nome
    }

    calcularMedia(n1: number, n2: number, n3: number): number {
        return (n1 + n2 + n3) / 3
    }

}