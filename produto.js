const produtos = [
    {
        nome: "Camiseta Jungkook",
        exclusividade: "Camiseta Exclusiva",
        preco: "26,90 cada",
        imagem: "camiseta do jungkook.jpg",
        descricao: "Camiseta exclusiva do Jungkook para os fãs do BTS."
    },
    {
        nome: "Army Bomb",
        exclusividade: "Army Bomb Exclusiva",
        preco: "799,00 cada",
        imagem: "army bomb.jpg",
        descricao: "Army Bomb para acompanhar e iluminar os shows do BTS."
    },
    {
        nome: "Photocard",
        exclusividade: "Photocard Exclusivo",
        preco: "32,90 cada",
        imagem: "photocard.jpg",
        descricao: "Photocard colecionável do BTS."
    },
    {
        nome: "Chaveiros",
        exclusividade: "Chaveiros BTS Exclusivos",
        preco: "13,50 cada",
        imagem: "chaveiros BTS.jpg",
        descricao: "Chaveiros temáticos do BTS para levar seus ídolos com você."
    }
];

let atual = Number(new URLSearchParams(localStorage.search).get("id")) || 0;

function mostrarProduto() {
    const produto = produtos[atual];
    document.getElementById("produto-nome").textContent = produto.nome;
    document.getElementById("produto-preco").textContent = produto.preco;
    document.getElementById("produto-exclusividade").textContent = produto.exclusividade;
    document.getElementById("produto-imagem").textContent = produto.imagem;
    document.getElementById("produto-descricao").textContent = produto.descricao;
}

function trocarProduto(passo) {
    atual = atual + passo;
    if (atual < 0) {
        atual = produtos.length - 1;
        if (atual >= produtos.length) {
            atual = 0
        }
    }

    mostrarProduto(); 
}

function mostrarAba(idDaAba, botaoClicado) {
    const conteudos = document.querySelectorAll(".conteudo-aba");
    conteudos.forEach(function (conteudo) {
        conteudo.classList.add("escondido");
    });

    const botoes = document.querySelectorAll(".aba");
    botoes.forEach(function (botao) {
        botao.classList.remove("ativa");
    });

    document.getElementById(idDaAba).classList.remove("escondido");
    botaoClicado.classList.add("ativa");
}

function mostrarAba(idDaAba, botaoClicado) {
    const conteudos = document.querySelectorAll(".conteudo-aba");
    conteudos.forEach(function (conteudo) {
        conteudo.classList.add("escondido");
    });

    const botoes = document.querySelectorAll(".aba");
    botoes.forEach(function (botao) {
        botao.classList.remove("ativa");
    });

    document.getElementById(idDaAba).classList.remove("escondido");
    botaoClicado.classList.add("ativa");
}

mostrarProduto();
