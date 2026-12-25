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

## Publicar con GitHub Pages

1. Sube el contenido de este proyecto a la rama principal de un repositorio de GitHub.
2. En el repositorio, abre **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**, selecciona la rama principal y la carpeta **/(root)**, y guarda.
4. Espera a que finalice la publicación y abre la URL que muestra GitHub Pages.

`index.html` está en la raíz y las rutas de estilos, scripts e imágenes son relativas, por lo que funcionan tanto en una página de usuario como en una página de proyecto.
