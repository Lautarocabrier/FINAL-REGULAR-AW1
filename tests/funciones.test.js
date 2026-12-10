import test from 'node:test';
import assert from 'node:assert/strict';
import { filtrarProductos, calcularTotal } from '../js/funciones.js';
const productos = [{nombre:'Café Brasil',categoria:'Café',precio:8500},{nombre:'Taza',categoria:'Accesorios',precio:6800}];
test('filtra por texto, categoría y precio', () => {
    assert.deepEqual(filtrarProductos(productos,'BRASIL','Café','9000'), [productos[0]]);
    assert.deepEqual(filtrarProductos(productos,'','Café','7000'), []);
    assert.deepEqual(filtrarProductos(productos,'','',''), productos);
});
test('calcula el total con cantidades', () => {
    assert.equal(calcularTotal([{precio:8500,cantidad:2},{precio:6800,cantidad:1}]),23800);
    assert.equal(calcularTotal([]),0);
});
