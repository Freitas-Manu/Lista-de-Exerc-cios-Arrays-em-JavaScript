const temperaturaCelsius = [25, 33, 15];

const temperaturaFahrenheit = temperaturaCelsius.map(temp => (temp * 9/5) + 32);

console.log(temperaturaFahrenheit);

//

const numeros = [1, 2, 3, 4, 5];

const pares = numeros.filter(num => num % 2 === 0);

console.log(pares);

//

const totalCarrinho = itens.reduce((total, item) => {
  return total + (item.preco * item.quantidade);
}, 0);