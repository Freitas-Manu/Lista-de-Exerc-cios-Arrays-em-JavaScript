const totalCarrinho = itens.reduce((total, item) => {
  return total + (item.preco * item.quantidade);
}, 0);