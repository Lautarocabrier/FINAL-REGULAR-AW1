export function leerCarrito() {
    try { return JSON.parse(localStorage.getItem('carrito')) || []; }
    catch { return []; }
}
export function guardarCarrito(carrito) {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarCantidad();
}
export function actualizarCantidad() {
    document.querySelector('#cantidad').textContent = leerCarrito().reduce((total, item) => total + item.cantidad, 0);
}
actualizarCantidad();
