import Produto from "./ProdutoDesconto"

const produto = new Produto("Mouse", 100)

produto.aplicarDesconto(20)

console.log("Preço com desconto:", produto.preco)