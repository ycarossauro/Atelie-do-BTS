// Contador de itens na mochila
let itensNoCarrinho = 0;

function equiparNoCarrinho(nomeDoProduto) {
    itensNoCarrinho = itensNoCarrinho + 1;
    document.getElementById("contador-carrinho").textContent = itensNoCarrinho;
    alert(nomeDoProduto + " foi guardada no seu carrinho!");
}