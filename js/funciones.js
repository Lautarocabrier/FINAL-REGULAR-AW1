export function filtrarProductos(productos, texto, categoria, maximo) {
    return productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto.trim().toLowerCase()) &&
        (!categoria || producto.categoria === categoria) &&
        (maximo === '' || producto.precio <= Number(maximo))
    );
}

export function calcularTotal(carrito) {
    return carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);
}

export function moneda(valor) {
    return new Intl.NumberFormat('es-AR', {style: 'currency', currency: 'ARS', maximumFractionDigits: 0}).format(valor);
}
