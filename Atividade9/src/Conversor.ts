export default class Conversor {

    celsius: number

    constructor(celsius: number) {
        this.celsius = celsius
    }

    paraFahrenheit(): number {
        return (this.celsius * 9/5) + 32
    }

}