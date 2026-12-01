const cliente = {
    id: 1,
    nome: "Carlos Oliveira",
    endereco: {
        rua: "Rua das Flores",
        numero: 123,
        cidade: "Valença"
    },
    interesses: ["Eletrônicos", "Livros", "Esportes"]
};

console.log(cliente.endereco.cidade, "\n");

console.log(cliente.interesses[0], "\n");

let clienteAtualizado = {
    ...cliente,
    endereco: {
        ...cliente.endereco,
        cidade: "Volta Redonda"
    }
};

console.log(clienteAtualizado.endereco.cidade, "\n");

cliente.interesses.forEach((interesse) => {
    console.log(interesse);
});
