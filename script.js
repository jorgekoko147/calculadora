const num1imput = document.getElementById('num1');
const num2imput = document.getElementById('num2');
const btnResta = document.getElementById('btnresta');
const btnsuma = document.getElementById('btnsuma');
const btnmultiplicacion = document.getElementById('btnmultiplicacion');
const btndivision = document.getElementById('btndivision');
const btnpotencia = document.getElementById('btnpotencia');
const btnraiz = document.getElementById('btnraiz');
const resultado = document.getElementById('resultado');

btnResta.addEventListener("click", function() {
    const num1 = parseFloat(num1imput.value);
    const num2 = parseFloat(num2imput.value);
  
    if (isNaN(num1) || isNaN(num2)) {
        resultado.textContent = 'numeros normales we.';
        return; 
    }
        const resta = num1 - num2;
        resultado.textContent = 'resultado: ' + resta;
});

btnsuma.addEventListener("click", function() {
    const num1 = parseFloat(num1imput.value);
    const num2 = parseFloat(num2imput.value);

    if (isNaN(num1) || isNaN(num2)) {
        resultado.textContent = 'numeros normales we.';
        return;
    }
    const suma = num1 + num2;
    resultado.textContent = 'resultado: ' + suma;
});

btnmultiplicacion.addEventListener("click", function() {
    const num1 = parseFloat(num1imput.value);
    const num2 = parseFloat(num2imput.value);

    if (isNaN(num1) || isNaN(num2)) {
        resultado.textContent = 'numeros normales we.';
        return;
    }
    const multiplicacion = num1 * num2;
    resultado.textContent = 'resultado: ' + multiplicacion;
});

btnpotencia.addEventListener("click", function() {
    const num1 = parseFloat(num1imput.value);
    const num2 = parseFloat(num2imput.value);

    if (isNaN(num1) || isNaN(num2)) {
        resultado.textContent = 'numeros normales we.';
        return;
    }
    const potencia = Math.pow(num1, num2);
    resultado.textContent = 'resultado: ' + potencia;
});

btndivision.addEventListener("click", function() {
    const num1 = parseFloat(num1imput.value);
    const num2 = parseFloat(num2imput.value);

    if (isNaN(num1) || isNaN(num2)) {
        resultado.textContent = 'numeros normales we.';
        return;
    }
    const division = num1 / num2;
    resultado.textContent = 'resultado: ' + division;
});

btnraiz.addEventListener("click", function() {
    const num1 = parseFloat(num1imput.value);

    if (isNaN(num1)) {
        resultado.textContent = 'numeros normales we.';
        return;
    }
    const raiz = Math.sqrt(num1);
    resultado.textContent = 'resultado: ' + raiz;
});
