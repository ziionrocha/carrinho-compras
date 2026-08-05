let totalGeral
limpar()

function adicionar() {
    let produto = document.getElementById("produto").value;
    let quantidadeProduto = document.getElementById("quantidade").value;

    if (quantidadeProduto <= 0) {
        alert('Quantidade inválida');
        return;
    }
    
    let nomeProduto = produto.split('-')[0];
    let valorUnidade = produto.split('R$')[1];
    let preco = quantidadeProduto * valorUnidade;
    let carrinho = document.getElementById("lista-produtos");
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidadeProduto}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`;
        totalGeral = totalGeral + preco;
        let campoTotal = document.getElementById('valor-total');
        campoTotal.textContent = `R$ ${totalGeral}`;
        document.getElementById('quantidade').value = '0';
}

function limpar() {
    totalGeral = 0;
    document.getElementById("lista-produtos").innerHTML = '';
    document.getElementById("valor-total").textContent = 'R$0';
}