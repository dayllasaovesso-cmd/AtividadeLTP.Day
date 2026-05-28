export default class Numeros {

    a: number
    b: number
    c: number

    constructor(a: number, b: number, c: number) {
        this.a = a
        this.b = b
        this.c = c
    }

    maior(): number {
        return Math.max(this.a, this.b, this.c)
    }

}