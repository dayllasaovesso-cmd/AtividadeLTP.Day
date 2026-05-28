export default class Palindromo {

    palavra: string

    constructor(palavra: string) {
        this.palavra = palavra
    }

    ehPalindromo(): boolean {

        const invertida = this.palavra.split("").reverse().join("")

        return this.palavra === invertida
    }

}