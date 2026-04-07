const express = require('express');
const app = express();
const PORT = 3000;

let estoque = [
    { id: "1", nome: "Teclado", qtd: 10 },
    { id: "2", nome: "Mouse", qtd: 25 }
];

app.get('/adicionar/:id/:nome/:qtd', (req, res) => {
    const { id, nome, qtd } = req.params;
    const novoProduto = { id, nome, qtd: parseInt(qtd) };
    
    estoque.push(novoProduto);
    res.send(`Produto ${nome} adicionado com sucesso!`);
});

app.get('/listar', (req, res) => {
    res.json(estoque);
});

app.get('/remover/:id', (req, res) => {
    const { id } = req.params;
    const tamanhoInicial = estoque.length;
    
    estoque = estoque.filter(p => p.id !== id);
    
    if (estoque.length < tamanhoInicial) {
        res.send(`Produto ID ${id} removido.`);
    } else {
        res.status(404).send("Produto não encontrado.");
    }
});

app.get('/editar/:id/:qtd', (req, res) => {
    const { id, qtd } = req.params;
    const produto = estoque.find(p => p.id === id);

    if (produto) {
        produto.qtd = parseInt(qtd);
        res.send(`Quantidade do produto ${produto.nome} atualizada para ${qtd}.`);
    } else {
        res.status(404).send("Produto não encontrado.");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});