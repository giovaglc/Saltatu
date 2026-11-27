# Saltatu · Web de reservas

Web estática y dinámica para alquiler de hinchables, monitores, magos, DJ, decoración, espuma y más. Incluye catálogo filtrable, carrito, fichas de producto, galería con lightbox y un formulario de reserva en 3 pasos que envía por email la solicitud completa a **saltatueventos@gmail.com**.

No hay pagos online: la web recoge una solicitud de reserva y Saltatu confirma disponibilidad y condiciones por email.

## Ver en local

No necesita instalación ni compilación. Desde esta carpeta:

```bash
python -m http.server 4173
```

Abre <http://127.0.0.1:4173/>. También funciona con `npx serve` o cualquier servidor estático.

> Al abrir `index.html` directamente con `file://` algunas funciones pueden verse limitadas por el navegador. Usa un servidor local.

## Activar el envío automático de emails (importante)

El formulario usa [FormSubmit](https://formsubmit.co/) con el endpoint:

```
https://formsubmit.co/ajax/saltatueventos@gmail.com
```

**La primera vez hay que activarlo:**

1. Envía una solicitud de prueba desde la web (o visita <https://formsubmit.co/saltatueventos@gmail.com>).
2. FormSubmit enviará un email de confirmación a `saltatueventos@gmail.com`.
3. Abre ese email y pulsa el enlace de activación.

Después de eso, cada solicitud llegará automáticamente a la bandeja de entrada con: datos de contacto, fecha/hora/duración del evento, dirección, número de invitados, servicios seleccionados, total estimado y observaciones.

Si el envío automático falla (por ejemplo, antes de activar FormSubmit), la web muestra opciones de respaldo: abrir la solicitud en tu app de correo, copiar el resumen al portapapeles o descargarlo como archivo de texto.

## Personalizar

- **Precios, productos y descripciones:** `js/data.js`.
- **Email de destino, zona de montaje y endpoint:** `js/config.js`.
- **Textos y secciones:** `index.html`.
- **Colores, animaciones y diseño responsive:** `css/styles.css`.
- **Fotos:** `assets/img/` (optimizadas; se usan también en `og-image.jpg` para redes sociales).

Los precios son orientativos. El formulario lo indica expresamente y la confirmación final se hace por email.

## Despliegue en GitHub Pages

El repositorio incluye `.github/workflows/deploy.yml`: al hacer push a `main`, publica la carpeta completa en GitHub Pages.

También puedes activarlo manualmente en **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)`**.

URL pública: `https://giovaglc.github.io/Saltatu/`

## Estructura

```
.
├── index.html              # Página completa y modales
├── css/styles.css          # Diseño, animaciones y responsive
├── js/config.js            # Configuración (email, endpoint, zona)
├── js/data.js              # Catálogo de 16 servicios
├── js/app.js               # Carrito, filtros, formulario, email y UI
├── assets/img/             # Fotos optimizadas
├── assets/favicon.svg      # Favicon
└── .github/workflows/      # Publicación automática en Pages
```
