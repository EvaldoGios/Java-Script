let produto = {
    id: 101,
    nome: "Teclado",
    preco: 150,
    estoque: 8,
    categoria: "Periférico"
};

console.log("Preço total: " + (produto.preco * produto.estoque), "\n");
console.log("Teclado: - R$" + produto.preco + " - Estoque: " + produto.estoque, "\n");

let produtoAtualizado = {
    ...produto,
    estoque: 6
};

console.log("Preço total atualizado: " + (produtoAtualizado.preco * produtoAtualizado.estoque), "\n");

const resultado = produto;

if (resultado !== undefined) {
    console.log(resultado.nome, "\n");
} else {
    console.log("Produto não encontrado", "\n");
}