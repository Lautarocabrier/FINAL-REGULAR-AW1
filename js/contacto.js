import './comun.js';
const formulario = document.querySelector('#consulta');
formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    const nombre = formulario.nombre.value.trim();
    const email = formulario.email.value.trim();
    const consulta = formulario.mensaje.value.trim();
    if (nombre.length < 2 || !email.includes('@') || consulta.length < 10) {
        document.querySelector('#estado').textContent = 'Revisá los datos ingresados.';
        return;
    }
    const mensaje = `Hola, soy ${nombre}. Mi correo es ${email}. Consulta: ${consulta}`;
    sessionStorage.setItem('pendiente', JSON.stringify({tipo:'consulta', mensaje}));
    location.href = 'confirmacion.html';
});
