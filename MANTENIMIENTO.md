# Guía de mantenimiento

Cómo actualizar el sitio desde el navegador, sin instalar nada. Todo se hace en GitHub: abrir el archivo, pulsar el lápiz (**Edit this file**) y confirmar con **Commit changes**. El sitio se actualiza en 1 o 2 minutos (si no ves el cambio, recarga con `Ctrl + F5`).

## Publicar por primera vez

1. Sube todo el contenido de la carpeta a la raíz del repositorio (incluido el archivo oculto `.nojekyll`).
2. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
3. El sitio queda en `https://CUENTA.github.io/REPOSITORIO/`. Copia esa dirección en la línea «Sitio publicado» del `README.md`.

## Imágenes y PDF

Súbelos a la carpeta indicada con **Add file → Upload files**, con estos nombres exactos (se distingue mayúsculas, tildes y extensión). Lo que no exista simplemente no se muestra.

| Qué | Dónde | Nombre |
|---|---|---|
| Carrusel (16:9) | `assets/img/` | `carrusel-1.jpg` (cartel escritura), `carrusel-2.jpg` y `carrusel-3.jpg` (registros escritura), `carrusel-4.jpg` (cartel digitalización), `carrusel-5.jpg` y `carrusel-6.jpg` (registros digitalización) |
| Sobre el proyecto (4:3) | `assets/img/` | `proyecto-1.jpg` … `proyecto-4.jpg` |
| Imágenes de cada texto (hasta 4) | `assets/img/` | `cuento-1.jpg`, `cuento-1-2.jpg`, `cuento-1-3.jpg`, `cuento-1-4.jpg`; igual para `cuento-2` … `cuento-6`. La primera es también la de la tarjeta del listado |
| Ilustración de cada protocolo | `assets/img/` | `protocolo-1.jpg` … `protocolo-4.jpg` |
| PDF de cada protocolo | `assets/pdf/` | `protocolo-1.pdf` … `protocolo-4.pdf` |

Recomendado: imágenes JPG de menos de 300 KB (se pueden reducir gratis en squoosh.app) y PDF de menos de 25 MB. GitHub no admite archivos de más de 100 MB.

## Textos y datos

- **Un texto o protocolo existente:** edita `cuentos/cuento-N.html` o `protocolos/protocolo-N.html`. Los títulos y autoras también aparecen en las tarjetas de `taller-escritura.html` y `taller-digitalizacion.html`.
- **Uno nuevo:** copia el contenido de una página existente, crea el archivo nuevo (`cuentos/cuento-7.html`), cambia título, autora y texto, y copia una línea `<li>…</li>` del listado para apuntar a la nueva página.
- Etiquetas básicas: `<p>` párrafo, `<h2>` subtítulo, `<em>` cursiva, `<strong>` negrita. Cada etiqueta que se abre debe cerrarse y las comillas del código son rectas (`"`).
- Si algo se rompe, usa **History** en el archivo para restaurar la versión anterior.

## Hipervínculos

```html
<!-- En palabras del texto -->
<a href="https://www.ejemplo.com" target="_blank" rel="noopener noreferrer">texto del enlace</a>

<!-- En una imagen (el atributo alt es obligatorio) -->
<a href="https://www.ejemplo.com"><img src="../assets/img/foto.jpg" alt="Descripción de la imagen"></a>
```

- Los enlaces externos deben empezar por `https://`.
- Entre páginas del sitio usa rutas relativas: desde la raíz `href="taller-escritura.html"`; desde `cuentos/` o `protocolos/` `href="../taller-escritura.html"`.

## Colores y modo oscuro

Los colores están al final de `assets/css/style.css`, en las variables de `:root` (modo claro) y `html[data-tema="oscuro"]` (modo oscuro). Paleta base: `#EBEFEE`, `#CCB499`, `#C8906D`, `#BB6C43`, `#4A413C`.

## Problemas frecuentes

| Síntoma | Causa probable |
|---|---|
| Error 404 al abrir el sitio | Pages aún no termina de publicar (espera 2 minutos y revisa la pestaña **Actions**) o la dirección está mal escrita |
| Una imagen no aparece | Nombre, mayúsculas o extensión distintos a los de la tabla |
| El PDF no se ve | El archivo no está en `assets/pdf/` con el nombre exacto; el visor indica la ruta que busca |
| Sin formato ni colores | La carpeta `assets/` quedó mal subida |
| El sitio no publica | El repositorio es privado (debe ser público en cuentas gratuitas) |
