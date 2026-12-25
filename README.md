# MOSVE — sitio estático

Sitio en español para un negocio de grúa y asistencia vial. Está hecho con HTML, CSS y JavaScript sin dependencias ni pasos de compilación, y se puede publicar directamente con GitHub Pages.

## Antes de publicar

1. Abre `src/js/config.js` y completa los datos reales del negocio:

   ```js
   window.MOSVE_CONFIG = {
     phone: "+CODIGO_PAIS_NUMERO",
     whatsapp: "CODIGO_PAIS_NUMERO",
     email: "contacto@tudominio.com",
   };
   ```

   Usa el prefijo internacional en ambos números. En `whatsapp`, escribe solo dígitos (sin `+`, espacios ni guiones). Puedes dejar `email` vacío si recibirás solicitudes por WhatsApp.
2. Las fotos reales de la grúa están en `assets/images/` (actualmente `image.png`, `image copy.png`, `image copy 2.png`, `image copy 3.png`, `image copy 4.png`, `image copy 5.png`). Para cambiarlas, reemplaza esos archivos o actualiza sus rutas en `index.html`.
3. Revisa los servicios, preguntas frecuentes y textos para que coincidan con lo que MOSVE ofrece y la zona donde trabaja.

El formulario abre WhatsApp con el mensaje preparado si se configuró un número; si no, usa el correo configurado. El visitante debe confirmar el envío en su propia aplicación. Como GitHub Pages solo sirve archivos estáticos, no se almacenan formularios ni se envían automáticamente.

