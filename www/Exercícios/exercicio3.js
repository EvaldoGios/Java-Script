const produtos = [
    { id: 1, nome: "Mouse sem fio", categoria: "Periféricos", preco: 89.90, estoque: 15, ativo: true },
    { id: 2, nome: "Teclado mecânico", categoria: "Periféricos", preco: 249.90, estoque: 8, ativo: true },
    { id: 3, nome: "Monitor 24 polegadas", categoria: "Monitores", preco: 799.90, estoque: 5, ativo: true },
    { id: 4, nome: "Cabo HDMI", categoria: "Acessórios", preco: 29.90, estoque: 0, ativo: true },
    { id: 5, nome: "Headset USB", categoria: "Áudio", preco: 159.90, estoque: 12, ativo: true },
    { id: 6, nome: "Webcam HD", categoria: "Periféricos", preco: 189.90, estoque: 0, ativo: false },
    { id: 7, nome: "Monitor 27 polegadas", categoria: "Monitores", preco: 1199.90, estoque: 3, ativo: true },
    { id: 8, nome: "Caixa de som", categoria: "Áudio", preco: 119.90, estoque: 7, ativo: false },
    { id: 9, nome: "Hub USB", categoria: "Acessórios", preco: 69.90, estoque: 20, ativo: true },
    { id: 10, nome: "Mousepad", categoria: "Acessórios", preco: 24.90, estoque: 25, ativo: true }
];

console.log(produtos[0].nome, "\n");

console.log(produtos[2].preco, "\n");

console.log(produtos.length);

produtos.forEach(produto => {
    console.log(produto.id + " — " + produto.nome + " — R$ " + produto.preco.toFixed(2));
});

const acessorios = produtos.filter(produto => produto.categoria === "Acessórios");

console.log(acessorios, "\n");

const preco = produtos.filter(produto => produto.preco < 100);

console.log(preco, "\n");

const estoque = produtos.filter(produto => produto.estoque > 0);

console.log(estoque, "\n");

const produtoativo = produtos.filter(produto => produto.ativo === true && produto.estoque > 0);
console.log(produtoativo, "\n");

function buscarProdutoPorId(id) {
    return produtos.find(produto => produto.id === id);
}

console.log(buscarProdutoPorId(3), "\n");

const nomesProdutos = produtos.map(produto => produto.nome);

console.log(nomesProdutos, "\n");

const resumosProdutos = produtos.map(produto => ({
    id: produto.id,
    nome: produto.nome,
    preco: produto.preco
}));

console.log(resumosProdutos, "\n");

const produtoEncontrado = produtos.find(produto => produto.id === 2);

const produtoAtualizado = {
    ...produtoEncontrado,
    preco: 219.90
};

console.log(produtoAtualizado, "\n");

const produtosAtualizados = produtos.map(produto =>
    produto.id === 5
        ? { ...produto, estoque: 10 }
        : produto
);

console.log(produtosAtualizados, "\n");

const novoProduto = {
    id: 11,
    nome: "Microfone USB",
    categoria: "Áudio",
    preco: 199.90,
    estoque: 10,
    ativo: true
};

const produtosComNovo = [...produtos, novoProduto];

const produtosSemRemovido = produtosComNovo.filter(produto => produto.id !== 6);

console.log("Vetor original:", produtos.length);
console.log("Após inclusão:", produtosComNovo.length);
console.log("Após remoção:", produtosSemRemovido.length);