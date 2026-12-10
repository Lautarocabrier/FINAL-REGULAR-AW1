import { leerCarrito, guardarCarrito } from './comun.js';
import { calcularTotal, moneda } from './funciones.js';
let carrito = leerCarrito();
const items = document.querySelector('#items');
const estado = document.querySelector('#estado');
function mostrar() {
    items.innerHTML = '';
    document.querySelector('#resumen').hidden = carrito.length === 0;
    estado.textContent = carrito.length ? '' : 'El carrito está vacío.';
    for (const item of carrito) {
        const fila = document.createElement('article');
        fila.className = 'item';
        fila.innerHTML = `<strong>${item.nombre}</strong><label>Cantidad <input type="number" min="1" max="99" value="${item.cantidad}"></label><span>${moneda(item.precio * item.cantidad)}</span><button type="button">Quitar</button>`;
        fila.querySelector('input').addEventListener('change', evento => {
            const cantidad = Number(evento.target.value);
            if (Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= 99) item.cantidad = cantidad;
            guardarCarrito(carrito); mostrar();
        });
        fila.querySelector('button').addEventListener('click', () => {
            carrito = carrito.filter(producto => producto.id !== item.id);
            guardarCarrito(carrito); mostrar();
        });
        items.appendChild(fila);
    }
    document.querySelector('#total').textContent = `Total: ${moneda(calcularTotal(carrito))}`;
}
document.querySelector('#pedido').addEventListener('submit', evento => {
    evento.preventDefault();
    const nombre = document.querySelector('#nombre').value.trim();
    const entrega = document.querySelector('#entrega').value;
    if (nombre.length < 2 || !entrega || !carrito.length) { estado.textContent = 'Revisá los datos del pedido.'; return; }
    const detalle = carrito.map(item => `${item.cantidad} x ${item.nombre}: ${moneda(item.precio * item.cantidad)}`).join('\n');
    const mensaje = `Hola, soy ${nombre}. Quiero hacer este pedido:\n${detalle}\nTotal: ${moneda(calcularTotal(carrito))}\nModalidad: ${entrega}`;
    sessionStorage.setItem('pendiente', JSON.stringify({tipo:'pedido', mensaje}));
    location.href = 'confirmacion.html';
});
mostrar();
