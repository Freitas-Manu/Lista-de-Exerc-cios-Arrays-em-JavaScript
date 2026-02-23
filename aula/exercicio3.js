const nomes = ["Ana", "Carlos", "Bruna", "Diego"];
nomes.forEach((nome) => {
    console.log(`Nome: ${nome}`);
});

//

const numeros = [2, 4, 6, 8];
const dobro = numeros.forEach((num) => {
    console.log(num * 2);
});

//

const numeros2 = [1, 2, 3, 4, 5];
const quadrados = numeros2.map((num) => num * num);
console.log(quadrados);

//

const alunos = ["João", "Maria", "Pedro"];
const alunosAtivos = alunos.map(nome => ({
nome: nome,
ativo: true
}));
console.log(alunosAtivos);

//

const numeros3 = [10, 15, 20, 25, 30];
const maioresQue20 = numeros3.filter(num => num > 20);
console.log(maioresQue20);

// 

const tarefas = [
{ id: 1, titulo: "Estudar JS", concluida: true },
{ id: 2, titulo: "Praticar React", concluida: false },
{ id: 3, titulo: "Fazer exercícios", concluida: true }
];
const tarefasConcluidas = tarefas.filter(tarefa => tarefa.concluida);
console.log(tarefasConcluidas);

//


const valores = [10, 20, 30, 40];
const soma = valores.reduce((total, valor) => total + valor, 0);
console.log(soma);

//

const frutas = ["maçã", "banana", "maçã", "laranja", "banana"];
const contagemFrutas = frutas.reduce((contagem, fruta) => {
contagem[fruta] = (contagem[fruta] || 0) + 1;
return contagem;
}, {});

console.log(contagemFrutas);

//


const produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 150 }
];
const nomesProdutosCaros = produtos
  .filter(produto => produto.preco > 100)
  .map(produto => produto.nome);

console.log(nomesProdutosCaros);


//Explique qual método de array você usaria em cada situação e por quê:

//a) Renderizar uma lista na tela
//   Usar o método forEach() para percorrer cada item da lista e renderizá-lo na tela.

//b) Somar o total de um carrinho
//   Usar o método reduce() para somar os preços de todos os produtos no carrinho.

//c) Exibir apenas itens ativos
//   Usar o método filter() para filtrar apenas os itens que estão ativos.

//d) Apenas executar um console.log para cada item
//   Usar o método forEach() para executar uma ação (como console.log) em cada item da lista.


