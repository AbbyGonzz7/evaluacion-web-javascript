// Selección de elementos del DOM
const btnSaludo = document.getElementById('btnSaludo');
const btnColor = document.getElementById('btnColor');

// Función para mostrar el saludo
btnSaludo.addEventListener('click', () => {
    alert('¡Hola! Bienvenido a mi página de evaluación.');
});

// Función para generar un color aleatorio y cambiar el fondo
function cambiarFondoAleatorio() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    
    const nuevoColor = `rgb(${r}, ${g}, ${b})`;
    document.body.style.backgroundColor = nuevoColor;
}

// Asignar evento al segundo botón
btnColor.addEventListener('click', cambiarFondoAleatorio);