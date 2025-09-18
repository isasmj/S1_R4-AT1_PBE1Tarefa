const app = require('express')();
const fs = require('fs/promises');
const { prependOnceListener } = require('process');
const PORT = 2666;

app.get('/soma/:num1/:num2', (req, res) => {
    try {
        const { num1, num2 } = req.params;
        const resultado = Number(num1) + Number(num2);
        res.send(`A soma dos dois números resulta em: ${ resultado }`);
    } catch (error) {
        res.send("Insira dois numeros de forma correta");
    }
});

app.get('/subtracao/:num1/:num2', (req, res) => {
    try {
        const { num1, num2 } = req.params;
        const resultado = Number(num1) - Number(num2);
        res.send(`A subtração dos dois números resulta em: ${ resultado }`);
    } catch (error) {
        res.send("Insira dois numeros de forma correta");
    }
});

app.get('/multiplicacao/:num1/:num2', (req, res) => {
    try {
        const { num1, num2 } = req.params;
        const resultado = Number(num1) * Number(num2);
        res.send(`A multiplicação dos dois números resulta em: ${ resultado }`);
    } catch (error) {
        res.send("Insira dois numeros de forma correta");
    }
});

app.get('/divisao/:num1/:num2', (req, res) => {
    try {
        const { num1, num2 } = req.params;
        const resultado = Number(num1) /Number(num2);
        res.send(`A divisão dos dois números resulta em: ${ resultado }`);
    } catch (error) {
        res.send("Insira dois numeros de forma correta");
    }
});
app.use((req, res) => {
    res.status(404).send('Página não encontrada!')
});

app.listen(PORT, () => {
    console.log(`servidor executando em localhost na porta: ${ PORT }`);
});

