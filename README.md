<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/img/logo-oscuro.svg">
    <img src="assets/img/logo.svg" alt="De la pluma al píxel" width="360">
  </picture>
</p>

# De la pluma al píxel · Galería web

Galería web con los resultados de la divulgación del proyecto de investigación sobre **mujeres escritoras en revistas literarias de Colombia** (siglos XIX y XX): los textos creados en un taller de investigación-creación y los protocolos de digitalización elaborados en un taller de transferencia.

**Sitio publicado:** [plumapixel.exploratoriohd.net](https://plumapixel.exploratoriohd.net/)

## Sobre el proyecto

El ciclo «De la pluma al píxel» se deriva del grupo de investigación **Colombia Tradiciones de la Palabra** (Universidad de Antioquia, desde 2007) y de la colaboración con el proyecto *Revistas culturales 2.0* de la Universidad de Tübingen, bajo los principios de acceso abierto y FAIR. Es una estrategia de Comunicación Pública de la Ciencia y Apropiación Social del Conocimiento, financiada por el Fondo de Apoyo para la Democratización del Conocimiento Académico de la Vicerrectoría de Investigación de la Universidad de Antioquia.

Se organizó en dos talleres:

| Taller | Responsable | Resultado en el sitio |
|---|---|---|
| **Taller de escritura** · *Creamos memoria: mujeres escritoras del siglo XIX y XX en Colombia* | Semillero de Investigación en Literatura | Seis textos de escritura creativa y biográfica, con sus ilustraciones |
| **Taller de digitalización** · Transferencia de protocolos de digitalización (*Minimal Computing*) | Exploratorio de Humanidades Digitales | Cuatro protocolos de digitalización, con su documento PDF |

## Qué contiene el sitio

- **Inicio:** carrusel con carteles y registros fotográficos de los talleres.
- **Sobre el proyecto:** contexto del grupo, del proyecto internacional y de los talleres.
- **Taller de escritura:** presentación del taller y galería de textos, cada uno con su página.
- **Taller de digitalización:** presentación del taller y listado de protocolos, con visor de PDF integrado.
- **Sobre nosotros:** equipos responsables y datos de contacto.
- Modo claro y oscuro, diseño adaptable a celulares y navegación accesible con teclado.

## Tecnología

Sitio estático en HTML, CSS y JavaScript, sin proceso de compilación ni dependencias que instalar. Se publica con **GitHub Pages** directamente desde la rama `main`.

- Visor de PDF: [PDF.js](https://mozilla.github.io/pdf.js/) (Apache License 2.0), incluido en `assets/js/pdfjs/`.
- Tipografías: Lora y Source Sans 3, desde Google Fonts.

## Estructura del repositorio

```
index.html                    Inicio
sobre-el-proyecto.html
taller-escritura.html
taller-digitalizacion.html
sobre-nosotros.html
cuentos/                      Una página por texto
protocolos/                   Una página por protocolo (con visor de PDF)
assets/
  css/style.css               Estilos y colores (modo claro y oscuro)
  js/                         Carrusel, modo oscuro y visor de PDF
  img/                        Logo, carrusel e ilustraciones
  pdf/                        PDF de los protocolos
MANTENIMIENTO.md              Guía para actualizar contenidos
```

## Ver el sitio en local

Abre `index.html` con doble clic, o, para verlo igual que en la web, desde una terminal en la carpeta del repositorio:

```bash
python3 -m http.server 8000
```

y entra a http://localhost:8000

## Actualizar contenidos

La guía paso a paso (imágenes, PDF, nuevos textos y protocolos, hipervínculos) está en [MANTENIMIENTO.md](MANTENIMIENTO.md).

## Créditos

- **Grupo de investigación:** Colombia Tradiciones de la Palabra, Universidad de Antioquia.
- **Taller de escritura:** coordinado por el Semillero de Investigación en Literatura. Talleristas: Saile Andrea Conde Fajardo y Yanina Berrío Chavarría.
- **Taller de digitalización y galería web:** Exploratorio de Humanidades Digitales.
- **Colaboración internacional:** proyecto *Revistas culturales 2.0*, Universidad de Tübingen.

Los datos de contacto están en la sección «Sobre nosotros» del sitio.

## Derechos de los contenidos

Los textos, ilustraciones, fotografías y protocolos publicados pertenecen a sus autoras y participantes. Su reutilización requiere autorización de las titulares.
