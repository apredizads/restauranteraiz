function abrirModal(event) {
    if (event) event.preventDefault(); // Impede o link de recarregar a página
    document.getElementById('modalLGPD').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modalLGPD').style.display = 'none';
    // Marca o checkbox automaticamente ao aceitar no modal
    const checkbox = document.getElementById('lgpd');
    if (checkbox) checkbox.checked = true;
}

// Fecha o modal se o usuário clicar fora da caixa
window.onclick = function(event) {
    const modal = document.getElementById('modalLGPD');
    if (event.target == modal) fecharModal();
}

let cart = [];

function addItem(nome, preco) {
    const itemExistente = cart.find(item => item.nome === nome);

    if (itemExistente) {
        itemExistente.qtd++;
    } else {
        cart.push({ nome, preco, qtd: 1 });
    }

    atualizarCarrinho();
}

function removerItem(nome) {
    cart = cart.filter(item => item.nome !== nome);
    atualizarCarrinho();
}

let produtos = [
    { nome: "Hamburguer", preco: 20 },
    { nome: "Pizza", preco: 35 },
    { nome: "Refrigerante", preco: 8 }
]

function carregarMenu() {
    let menu = document.getElementById("menu")

    produtos.forEach(produto => {
        let div = document.createElement("div")

        div.innerHTML = `
            <h3>${produto.nome}</h3>
            <p>R$ ${produto.preco}</p>
            <button onclick="adicionarCarrinho('${produto.nome}', ${produto.preco})">+</button>
        `

        menu.appendChild(div)
    })
}