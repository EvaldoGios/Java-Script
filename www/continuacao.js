//Exercício 1

let num = [1, 2, 3, 4, 5, 6]
let numerosPares = num.filter(num => num%2 == 0)
console.log(numerosPares)

// Exercício 2

let valores = [5, 12, 8, 20, 15, 3];

let valoresFiltrados = [];

valores.forEach(valor => {
    if (valor > 10) {
        console.log(valor);
    }
});

console.log(valoresFiltrados);

// Exercício 3

let nms = ["Ana", "João", "Gabriel", "Lu"]

let nomesFiltrados = [];

nms.forEach(nome => {
    if (nome.length < 5) {
        console.log(nome);
    }
});

console.log(nomesFiltrados);

// Exercício 4

let lista = [0, 1, 0, 3, 5, 0, 7]

let numerosMaiores = lista.filter(numero => {
    return numero !== 0
})

console.log(numerosMaiores)

// Exercício 5

let paises = ["Brasil", "Argentina", "Chile"]

paises.pop()

console.log(paises)

// Exercício 6

let senha = "12345678"

console.log(senha.length)

if (senha.length < 8) {
    console.log("senha invalida! minimo de 8 caracteres")
} else {
    console.log("senha válida")
}