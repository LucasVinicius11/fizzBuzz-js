// 1. Selecionar os elementos do HTML que vamos usar
const inputElemento = document.getElementById('numeroEntrada');
const botaoElemento = document.getElementById('verificarBtn');
const resultadoElemento = document.getElementById('resultado');

// 2. A função FizzBuzz original, adaptada para o contexto do DOM
function fizzBuzz(entrada) {
    // Primeiro, validamos se a entrada é um número. isNaN() significa "Is Not a Number".
    if (isNaN(entrada)) {
        return 'Entrada inválida. Por favor, digite um número.';
    }

    // A lógica principal do jogo
    if (entrada % 3 === 0 && entrada % 5 === 0) {
        return "FizzBuzz";
    } else if (entrada % 3 === 0) {
        return 'Fizz';
    } else if (entrada % 5 === 0) {
        return "Buzz";
    } else {
        return entrada; // Retorna o próprio número se nenhuma condição for atendida
    }
}

// 3. Função para ser executada quando o botão for clicado
function verificarNumero() {
    // Pega o valor do campo de input. Ele vem como string.
    const valorInput = inputElemento.value;

    // Verifica se o campo está vazio
    if (valorInput === '') {
        resultadoElemento.textContent = 'Por favor, digite um número.';
        return; // Para a execução da função aqui
    }

    // Converte o valor do input (que é uma string) para um número
    const numero = Number(valorInput);

    // Chama a função fizzBuzz com o número convertido
    const resultado = fizzBuzz(numero);

    // Atualiza o texto do elemento de resultado na página
    resultadoElemento.textContent = `Resultado: ${resultado}`;
}

// 4. Adicionar um "escutador de eventos" para o clique no botão
botaoElemento.addEventListener('click', verificarNumero);

// Bônus: Permitir que o usuário pressione "Enter" no campo de input
inputElemento.addEventListener('keyup', function(event) {
    if (event.key === 'Enter') {
        verificarNumero();
    }
});