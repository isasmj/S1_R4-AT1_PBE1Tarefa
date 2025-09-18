const app = require('express')();
const fs = require('fs/promises');
const { prependOnceListener } = require('process');
const PORT = 2666;

app.use((req, res) => {
    res.status(404).send('Página não encontrada!')
});

app.listen(PORT, () => {
    console.log(`servidor executando em localhost na porta: ${ PORT }`);
});