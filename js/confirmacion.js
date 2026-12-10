import { guardarCarrito } from './comun.js';
import { whatsapp } from './config.js';
const pendiente = JSON.parse(sessionStorage.getItem('pendiente') || 'null');
const detalle = document.querySelector('#detalle');
const enlace = document.querySelector('#whatsapp');
const confirmar = document.querySelector('#confirmar');
const estado = document.querySelector('#estado');
if (!pendiente) detalle.textContent = 'No hay ningún pedido o consulta pendiente.';
else {
    document.querySelector('#titulo').textContent = pendiente.tipo === 'pedido' ? 'Pedido preparado' : 'Consulta preparada';
    detalle.textContent = pendiente.mensaje;
    detalle.style.whiteSpace = 'pre-line';
    enlace.href = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(pendiente.mensaje)}` : `https://api.whatsapp.com/send?text=${encodeURIComponent(pendiente.mensaje)}`;
    enlace.hidden = false;
    if (!whatsapp) estado.textContent = 'Modo demostración: elegí tu propio contacto de prueba en WhatsApp.';
    enlace.addEventListener('click', () => { confirmar.hidden = false; });
    confirmar.addEventListener('click', () => {
        if (pendiente.tipo === 'pedido') guardarCarrito([]);
        sessionStorage.removeItem('pendiente');
        enlace.hidden = true; confirmar.hidden = true;
        estado.textContent = 'Envío marcado como realizado. La recepción debe confirmarse por WhatsApp.';
        document.querySelector('#titulo').textContent = 'Gracias por comunicarte';
    });
}
