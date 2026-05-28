export default class Operacoes {

    calcular(a: number, b: number, operacao: string): number {

        if (operacao === "soma") return a + b
        if (operacao === "subtrai") return a - b
        if (operacao === "multiplica") return a * b
        if (operacao === "divide") return a / b

        return 0
    }

}