export default class Usuario {

    nome: string
    email: string

    constructor(nome: string, email: string) {
        this.nome = nome
        this.email = email
    }

    validarEmail(): string {

        if (this.email.includes("@") && this.email.includes(".")) {
            return "Email válido"
        }

        return "Email inválido"
    }

}