// 1. Transformar o imposto em uma constante
const impostoGlobal = 0.10;

const meuCarrinho = {
  produtos: [],

  // 2. Method Shorthand
  adicionarProduto(nomeProduto, precoProduto) {
    // 3. Property Shorthand
    const nome = nomeProduto;
    const preco = precoProduto;

    const novoProduto = { nome, preco };

    this.produtos.push(novoProduto);
  },

  // 2. Method Shorthand
  gerarRecibo() {
    // 4. Reduce com Arrow Function concisa
    const total = this.produtos.reduce(
      (soma, produto) => soma + produto.preco,
      0
    );

    const totalComImposto = total + total * impostoGlobal;

    // 5. Template String
    return `Total da compra: R$ ${totalComImposto.toFixed(2)}`;
  }
};