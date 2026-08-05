# Serenidad Spa — sitio web multipágina

Proyecto frontend funcional para un centro de estética, bienestar y masajes. Incluye HTML semántico, SCSS modular, CSS compilado y JavaScript vanilla.

## Abrir el proyecto

1. Abre la carpeta `spa-estetica` en Visual Studio Code.
2. Abre `index.html` directamente en el navegador o utiliza la extensión **Live Server**.
3. El archivo `css/styles.css` ya está compilado, por lo que el proyecto funciona sin instalar nada.

## Páginas

- `index.html`: inicio, hero, servicios, video y llamada a la acción.
- `citas.html`: formulario, validación, preselección por URL y resumen dinámico.
- `contacto.html`: formulario de contacto, información y espacio para mapa.
- `nosotros.html`: historia, misión, visión, valores y equipo.
- `politica-privacidad.html` y `terminos.html`: plantillas legales de ejemplo.

## Compilar SCSS

El CSS listo está en `css/styles.css`. Para trabajar con Sass:

```bash
npm install
npm run sass
```

Para recompilar una sola vez:

```bash
npm run sass:build
```

> Nota: el CSS compilado contiene la implementación completa. Los parciales SCSS están organizados como base para que puedas continuar separando componentes durante el desarrollo.

## Personalización rápida

### Nombre y logo
Reemplaza los SVG de `assets/images/logo-spa.svg` y `logo-spa-light.svg`.

### Imágenes y video
Sustituye los archivos dentro de `assets/images/` y `assets/videos/local-spa.mp4`. Conserva los nombres o actualiza las rutas en el HTML.

### Colores
Los colores principales están al inicio de `css/styles.css`, dentro de `:root`. La paleta activa es Serenidad botánica:

- `#F4F1EA`
- `#B8C7B0`
- `#7F9A8C`
- `#4F665C`

Paletas alternativas propuestas:

**Calma costera:** `#F7F4EF`, `#BFD7D5`, `#8FB3B0`, `#61747F`.

**Armonía floral:** `#FBF7F2`, `#D8CBD8`, `#B7C9BE`, `#6E6675`.

### Servicios y precios
Edita las tarjetas en `index.html` y el objeto `SERVICES` en `js/citas.js`. Los precios se calculan de forma demostrativa según la duración.

### Colaboradoras y horarios
Modifica los `<option>` del formulario en `citas.html` y las tarjetas del equipo en `nosotros.html`.

### Redes sociales y contacto
Busca y reemplaza:

- `https://wa.me/50661449411`
- `contacto@tuspa.com`
- enlaces de Facebook, Instagram y TikTok
- dirección, horario y teléfono

### Formularios
Los formularios validan la información pero no la envían. Los puntos de integración están comentados en:

- `submitAppointment()` en `js/citas.js`
- formulario de contacto y newsletter en `js/main.js`

No almacenes datos personales en `localStorage`. Conecta un backend seguro mediante HTTPS, validación del lado del servidor, protección CSRF, control de acceso y políticas de retención.

## Fuentes

El proyecto usa Hind y Playfair Display desde Google Fonts. Eiosaka y Brilliance Spa Dingbat se declaran como fuentes locales opcionales, pero sus archivos no están incluidos. Revisa `assets/fonts/README.md` y la licencia de cada fuente antes de publicarla.

## Accesibilidad incluida

- enlace para saltar al contenido
- navegación por teclado
- `aria-current`, `aria-live` y mensajes asociados a campos
- estados `:focus-visible`
- jerarquía de encabezados
- contraste y textos alternativos
- respeto por `prefers-reduced-motion`

## Antes de publicar

1. Reemplaza todo el contenido de muestra.
2. Conecta los formularios a un backend.
3. Revisa las plantillas legales con asesoría adecuada.
4. Optimiza tus fotografías a WebP o AVIF.
5. Comprueba el sitio con Lighthouse y en varios dispositivos.
