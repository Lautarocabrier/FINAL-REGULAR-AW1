# FINAL LAUTARO CABRIER AW1
Punto Café es una tienda de café y accesorios desarrollada por Lautaro Cabrier para Aplicaciones Web 1.

## Ejecutar
Abrir la carpeta en VS Code y usar Live Server, o ejecutar `python -m http.server 8000` y entrar a http://localhost:8000. No abrir el HTML directamente porque fetch y los módulos requieren HTTP.

## Pruebas
Con Node.js 22: `npm test`.

## WhatsApp
En `js/config.js` colocar un número propio o autorizado, internacional sin + ni espacios. Sin número se abre el selector de contactos de WhatsApp como demostración. El usuario debe enviar el mensaje en WhatsApp y volver para confirmar manualmente. No se verifica recepción ni se cobra en línea.

## Publicación

[Visitar Punto Café en GitHub Pages](https://lautarocabrier.github.io/FINAL-REGULAR-AW1/).

GitHub Actions ejecuta las pruebas con cada cambio en la rama `main` y publica el sitio cuando pasan.
