// CRM CAMC - Sistema de Atendimento ao Cliente

function mostrarSecao(nome) {
    document.querySelectorAll(".secao").forEach(secao => {
        secao.hidden = true;
    });

    const secaoSelecionada = document.getElementById(nome);

    if (secaoSelecionada) {
        secaoSelecionada.hidden = false;
    }
}

// Armazenamento local
function salvarDados(chave, dados) {
    localStorage.setItem(chave, JSON.stringify(dados));
}

function obterDados(chave) {
    return JSON.parse(localStorage.getItem(chave) || "[]");
}

// Evita que textos cadastrados sejam interpretados como HTML
function escaparHTML(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, caractere => {
        const mapa = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
        return mapa[caractere];
    });
}

// CLIENTES
document.getElementById("formClientes").addEventListener("submit", function(e) {
    e.preventDefault();

    const cliente = {
        nome: document.getElementById("nomeCliente").value,
        telefone: document.getElementById("telefoneCliente").value,
        email: document.getElementById("emailCliente").value,
        endereco: document.getElementById("enderecoCliente").value
    };

    const clientes = obterDados("clientes");
    clientes.push(cliente);
    salvarDados("clientes", clientes);

    this.reset();
    renderizarClientes();

    alert("Cliente cadastrado com sucesso!");
});

function renderizarClientes() {
    const clientes = obterDados("clientes");
    const lista = document.getElementById("listaClientes");

    lista.innerHTML = clientes.map((cliente, i) => `
        <div class="registro">
            <strong>${escaparHTML(cliente.nome)}</strong><br>
            Telefone: ${escaparHTML(cliente.telefone)}<br>
            E-mail: ${escaparHTML(cliente.email)}<br>
            Endereço: ${escaparHTML(cliente.endereco)}
            <button onclick="excluirRegistro('clientes', ${i})">Excluir</button>
        </div>
    `).join("");
}

// PRODUTOS
document.getElementById("formProdutos").addEventListener("submit", function(e) {
    e.preventDefault();

    const produto = {
        nome: document.getElementById("nomeProduto").value,
        codigo: document.getElementById("codigoProduto").value,
        preco: document.getElementById("precoProduto").value,
        estoque: document.getElementById("estoqueProduto").value
    };

    const produtos = obterDados("produtos");
    produtos.push(produto);
    salvarDados("produtos", produtos);

    this.reset();
    renderizarProdutos();

    alert("Produto cadastrado com sucesso!");
});

function renderizarProdutos() {
    const produtos = obterDados("produtos");

    document.getElementById("listaProdutos").innerHTML = produtos.map((produto, i) => `
        <div class="registro">
            <strong>${escaparHTML(produto.nome)}</strong><br>
            Código: ${escaparHTML(produto.codigo)}<br>
            Preço: R$ ${escaparHTML(produto.preco)}<br>
            Estoque: ${escaparHTML(produto.estoque)}
            <button onclick="excluirRegistro('produtos', ${i})">Excluir</button>
        </div>
    `).join("");
}

// COMPRAS
document.getElementById("formCompras").addEventListener("submit", function(e) {
    e.preventDefault();

    const compra = {
        cliente: document.getElementById("clienteCompra").value,
        produto: document.getElementById("produtoCompra").value,
        quantidade: document.getElementById("quantidadeCompra").value,
        valor: document.getElementById("valorCompra").value,
        data: document.getElementById("dataCompra").value
    };

    const compras = obterDados("compras");
    compras.push(compra);
    salvarDados("compras", compras);

    this.reset();
    renderizarCompras();

    alert("Compra registrada com sucesso!");
});

function renderizarCompras() {
    const compras = obterDados("compras");

    document.getElementById("listaCompras").innerHTML = compras.map((compra, i) => `
        <div class="registro">
            <strong>Cliente:</strong> ${escaparHTML(compra.cliente)}<br>
            Produto: ${escaparHTML(compra.produto)}<br>
            Quantidade: ${escaparHTML(compra.quantidade)}<br>
            Valor: R$ ${escaparHTML(compra.valor)}<br>
            Data: ${escaparHTML(compra.data)}
            <button onclick="excluirRegistro('compras', ${i})">Excluir</button>
        </div>
    `).join("");
}

// ATENDIMENTOS
document.getElementById("formAtendimentos").addEventListener("submit", function(e) {
    e.preventDefault();

    const atendimento = {
        cliente: document.getElementById("clienteAtendimento").value,
        tipo: document.getElementById("tipoAtendimento").value,
        descricao: document.getElementById("descricaoAtendimento").value,
        status: document.getElementById("statusAtendimento").value
    };

    const atendimentos = obterDados("atendimentos");
    atendimentos.push(atendimento);
    salvarDados("atendimentos", atendimentos);

    this.reset();
    renderizarAtendimentos();

    alert("Atendimento registrado com sucesso!");
});

function renderizarAtendimentos() {
    const atendimentos = obterDados("atendimentos");

    document.getElementById("listaAtendimentos").innerHTML = atendimentos.map((atendimento, i) => `
        <div class="registro">
            <strong>Cliente:</strong> ${escaparHTML(atendimento.cliente)}<br>
            Tipo: ${escaparHTML(atendimento.tipo)}<br>
            Descrição: ${escaparHTML(atendimento.descricao)}<br>
            Status: ${escaparHTML(atendimento.status)}
            <button onclick="excluirRegistro('atendimentos', ${i})">Excluir</button>
        </div>
    `).join("");
}

// RECLAMAÇÕES
document.getElementById("formReclamacoes").addEventListener("submit", function(e) {
    e.preventDefault();

    const reclamacao = {
        cliente: document.getElementById("clienteReclamacao").value,
        assunto: document.getElementById("assuntoReclamacao").value,
        descricao: document.getElementById("descricaoReclamacao").value,
        status: document.getElementById("statusReclamacao").value
    };

    const reclamacoes = obterDados("reclamacoes");
    reclamacoes.push(reclamacao);
    salvarDados("reclamacoes", reclamacoes);

    this.reset();
    renderizarReclamacoes();

    alert("Reclamação registrada com sucesso!");
});

function renderizarReclamacoes() {
    const reclamacoes = obterDados("reclamacoes");

    document.getElementById("listaReclamacoes").innerHTML = reclamacoes.map((reclamacao, i) => `
        <div class="registro">
            <strong>Cliente:</strong> ${escaparHTML(reclamacao.cliente)}<br>
            Assunto: ${escaparHTML(reclamacao.assunto)}<br>
            Descrição: ${escaparHTML(reclamacao.descricao)}<br>
            Status: ${escaparHTML(reclamacao.status)}
            <button onclick="excluirRegistro('reclamacoes', ${i})">Excluir</button>
        </div>
    `).join("");
}

// AVALIAÇÕES
document.getElementById("formAvaliacoes").addEventListener("submit", function(e) {
    e.preventDefault();

    const avaliacao = {
        cliente: document.getElementById("clienteAvaliacao").value,
        produto: document.getElementById("produtoAvaliacao").value,
        nota: document.getElementById("notaAvaliacao").value,
        comentario: document.getElementById("comentarioAvaliacao").value
    };

    const avaliacoes = obterDados("avaliacoes");
    avaliacoes.push(avaliacao);
    salvarDados("avaliacoes", avaliacoes);

    this.reset();
    renderizarAvaliacoes();

    alert("Avaliação registrada com sucesso!");
});

function renderizarAvaliacoes() {
    const avaliacoes = obterDados("avaliacoes");

    document.getElementById("listaAvaliacoes").innerHTML = avaliacoes.map((avaliacao, i) => `
        <div class="registro">
            <strong>Cliente:</strong> ${escaparHTML(avaliacao.cliente)}<br>
            Produto: ${escaparHTML(avaliacao.produto)}<br>
            Nota: ${escaparHTML(avaliacao.nota)} de 5<br>
            Comentário: ${escaparHTML(avaliacao.comentario)}
            <button onclick="excluirRegistro('avaliacoes', ${i})">Excluir</button>
        </div>
    `).join("");
}

// EXCLUIR REGISTROS
function excluirRegistro(chave, indice) {
    if (!confirm("Deseja realmente excluir este registro?")) {
        return;
    }

    const dados = obterDados(chave);
    dados.splice(indice, 1);
    salvarDados(chave, dados);

    if (chave === "clientes") renderizarClientes();
    if (chave === "produtos") renderizarProdutos();
    if (chave === "compras") renderizarCompras();
    if (chave === "atendimentos") renderizarAtendimentos();
    if (chave === "reclamacoes") renderizarReclamacoes();
    if (chave === "avaliacoes") renderizarAvaliacoes();
}

// CARREGAR DADOS AO ABRIR
function carregarSistema() {
    renderizarClientes();
    renderizarProdutos();
    renderizarCompras();
    renderizarAtendimentos();
    renderizarReclamacoes();
    renderizarAvaliacoes();

    mostrarSecao("clientes");
}

carregarSistema();