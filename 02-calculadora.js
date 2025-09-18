const app = require('express')();
const fs = require('fs/promises');
const { prependOnceListener } = require('process');
const PORT = 3555;

app.get('/calculadora', (req, res) => {
    try {
        const { operacao, numOne, numTwo } = req.query;
        const n1 = parseFloat(numOne);
        const n2 = parseFloat(numTwo);

        if (isNaN(n1) || isNaN(n2)) {
            return res.status(400).send("Erro: Os números devem ser números válidos.");
        }

        let resultado;
        let operacaoName;

        if (operacao === "soma") {
            resultado = n1 + n2;
            operacaoName = "soma";
        } else if (operacao === "subtracao") {
            resultado = n1 - n2;
            operacaoName = "subtração";
        } else if (operacao === "multiplicacao") {
            resultado = n1 * n2;
            operacaoName = "multiplicação";
        } else if (operacao === "divisao") {
            if (n2 === 0) {
                return res.status(400).send("Erro: Não é possível dividir por zero.");
            }
            resultado = n1 / n2;
            operacaoName = 'divisão';
        } else {
            return res.status(400).send("Erro: Operação inválida. Use soma, subtracao, multiplicacao ou divisao.");
        }

        res.send(`Resultado da ${operacaoName} é igual a ${resultado}`)
    } catch (error) {
        res.send("Insira dois numeros de forma correta");
    }
});
    
app.use((req, res) => {
    res.status(404).send("Página não encontrada!")
});

app.listen(PORT, () => {
    console.log(`servidor executando em localhost na porta: ${PORT}`);
}); 