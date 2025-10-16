// Buscar los elementos de la página
const lado = document.getElementById('lado');
const boton = document.getElementById('calcular');
const mensaje = document.getElementById('mensaje');

// Cuando se hace clic en el botón
boton.addEventListener('click', function() {
    let valor = lado.value.trim(); // tomar el valor del cuadro

    // Revisar si el valor está vacío o es incorrecto
    if (valor === '' || isNaN(valor) || parseFloat(valor) <= 0) {
        mensaje.textContent = 'Por favor ingresa un número.';
        mensaje.className = 'mensaje-error';
    } else {
        let numero = parseFloat(valor);
        let area = numero * numero;
        mensaje.textContent = 'El área del cuadrado es: ' + area + ' cm²';
        mensaje.className = 'mensaje-correcto';
    }
});

