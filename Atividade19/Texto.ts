export default class Texto {

    conteudo: string

    constructor(conteudo: string) {
        this.conteudo = conteudo
    }

    repetir(vezes: number): string {

        let resultado = ""

        for (let i = 0; i < vezes; i++) {
            resultado += this.conteudo
        }

        return resultado
    }

}