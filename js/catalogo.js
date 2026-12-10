import { leerCarrito, guardarCarrito } from './comun.js';
import { filtrarProductos, moneda } from './funciones.js';
const lista = document.querySelector('#productos');
const buscar = document.querySelector('#buscar');
const categoria = document.querySelector('#categoria');
const precio = document.querySelector('#precio');
const estado = document.querySelector('#estado');
let productos = [];
function mostrar() {
    const filtrados = filtrarProductos(productos, buscar.value, categoria.value, precio.value);
    lista.innerHTML = '';
    estado.textContent = filtrados.length ? `${filtrados.length} productos encontrados` : 'No hay productos para esta búsqueda.';
    for (const producto of filtrados) {
        const tarjeta = document.createElement('article');
        tarjeta.className = 'producto';
        tarjeta.innerHTML = `<img src="${producto.imagen}" alt="${producto.nombre}"><h2>${producto.nombre}</h2><p>${producto.descripcion}</p><p><strong>${moneda(producto.precio)}</strong></p><button class="boton">Agregar al carrito</button>`;
        tarjeta.querySelector('button').addEventListener('click', () => agregar(producto));
        lista.appendChild(tarjeta);
    }
}
function agregar(producto) {
    const carrito = leerCarrito();
    const item = carrito.find(item => item.id === producto.id);
    if (item) item.cantidad++;
    else carrito.push({...producto, cantidad: 1});
    guardarCarrito(carrito);
    estado.textContent = `${producto.nombre} agregado al carrito.`;
}
async function cargar() {
    try {
        const respuesta = await fetch('datos/productos.json');
        if (!respuesta.ok) throw new Error('Error al cargar');
        productos = await respuesta.json();
        mostrar();
    } catch (error) { estado.textContent = 'No se pudo cargar el catálogo. Recargá la página.'; }
}
for (const filtro of [buscar, categoria, precio]) filtro.addEventListener('input', mostrar);
cargar();
