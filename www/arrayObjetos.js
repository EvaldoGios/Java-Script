
let livros = [
    { titulo: "Diário de uma paixão", autor: "Nicholas Sparks", ano: 2004 },
    { titulo: "O Hobbit", autor: "J.R.R. Tolkien", ano: 1937 },
    { titulo: "1984", autor: "George Orwell", ano: 1949 }
];

console.log(livros[0].titulo, "\n");

livros.forEach(livro => console.log(livro.titulo, "\n"));

let recentes = livros.filter(livro => livro.ano > 2000);
console.log(recentes, "\n");

const produtos = [
    { id: 1, nome: "Camiseta", preco: 60 },
    { id: 2, nome: "Calça", preco: 120 },
    { id: 3, nome: "Tênis", preco: 150 }
];

const produtoEncontrado = produtos.find(produto => produto.id === 2);

console.log(produtoEncontrado, "\n");

const resultado = produtos.find(produto => produto.id === 4);

if (resultado !== undefined) {
    console.log(resultado.nome, "\n");
} else {
    console.log("Produto não encontrado", "\n");
}

const produto = {
    id: 1,
    nome: "Camiseta",
    preco: 60
};

const produtoAtualizado = {
    ...produto,
    preco: 70
};

console.log(produto, "\n");

console.log(produtoAtualizado, "\n");

const exemplo = {
    preco: 100,
    ...produto
};

console.log(exemplo.preco, "\n");

const nomes = ["Ana", "Carlos"];

const novosNomes = [...nomes, "Evaldo"];

console.log(nomes, "\n");
console.log(novosNomes, "\n");