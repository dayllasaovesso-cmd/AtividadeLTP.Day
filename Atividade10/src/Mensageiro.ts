export default class Mensageiro {

    remetente: string

    constructor(remetente: string) {
        this.remetente = remetente
    }

    enviar(destinatario: string, mensagem: string) {

        console.log("De:", this.remetente)
        console.log("Para:", destinatario)
        console.log("Mensagem:", mensagem)

    }

}