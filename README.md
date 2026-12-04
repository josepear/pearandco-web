# Pear&co — Web corporativa estática

Sitio one-page de **Pear&co** (pearandco.es): comunicación, transformación digital y creatividad.
Construido desde cero con **HTML5, CSS y JavaScript puros**. Sin WordPress, sin CMS, sin backend y sin proceso de build obligatorio.

## Ver en vivo

- **GitHub Pages (preview):** https://josepear.github.io/pearandco-web/
- **Producción prevista:** https://pearandco.es/

GitHub Pages sirve el repositorio tal cual, sin build. El despliegue definitivo puede hacerse por FTP en cualquier hosting compartido.

## Stack

- **HTML5 semántico** con SEO, Open Graph, Twitter Cards y datos estructurados (JSON-LD).
- **CSS moderno**: custom properties, Grid + Flexbox, `@keyframes`, transiciones y enfoque mobile-first.
- **JavaScript vanilla ES6+**: Intersection Observer, parallax, rotador con efecto glitch, cursor propio, menú móvil y tema claro/oscuro con `localStorage`.
- **Lottie** mediante `lottie-player` (CDN) y una animación local en `assets/lottie/hero-animation.json`.
- **Google Fonts**: Unbounded (display), Space Grotesk (texto) y Space Mono (etiquetas).
- Sin Bootstrap, sin plantillas y sin frameworks.

## Estructura

```text
pearandco-web/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── lottie/
│   │   └── hero-animation.json
│   ├── svg/
│   │   ├── logo.svg
│   │   ├── favicon.svg
│   │   └── icons/            # 15 iconos de servicio + redes sociales
│   └── img/
│       ├── og-image.png
│       └── og-image.svg      # fuente editable de la imagen OG
├── .htaccess                 # caché, compresión y cabeceras (opcional)
├── robots.txt
├── sitemap.xml
├── README.md
└── .gitignore
```

## Clonar y previsualizar

```bash
git clone https://github.com/josepear/pearandco-web.git
cd pearandco-web
python3 -m http.server 8080
```

Abre `http://localhost:8080`.

También puedes abrir `index.html` directamente, pero conviene usar un servidor local: el navegador bloquea la carga del JSON de Lottie por `fetch` en `file://` y el formulario necesita HTTP/HTTPS.

## Personalización

### 1. Contenido

Todo el texto está en `index.html`, ordenado por secciones (`hero`, `servicios`, `clientes`, `contacto`, `footer`). No hay CMS ni datos externos.

### 2. Colores e identidad

Los tokens están al principio de `css/styles.css`:

```css
:root {
  --bg: #08070d;
  --text: #f5f1e8;
  --lime: #d6ff3f;
  --magenta: #ff2e93;
  --violet: #7a5cff;
  --cyan: #35e6ff;
  --orange: #ff5a1f;
  --blue: #2b45ff;
}
```

Cada pilar de servicios define su propia identidad en `.pillar--com`, `.pillar--digital` y `.pillar--creative` (`--pillar-bg`, `--pillar-ink`). Cambiar esos valores cambia el bloque completo de color.

> El modo claro se controla con `[data-theme="light"]`. El sitio arranca en oscuro y recuerda la preferencia del usuario.

### 3. Tipografías

Se cargan desde Google Fonts en el `<head>` de `index.html`. Para cambiarlas, actualiza el `<link>` y las variables `--font-display`, `--font-body` y `--font-mono`.

### 4. Clientes

Sustituye cada `<li class="client">Nombre</li>` por el logo real:

```html
<li class="client">
  <img src="assets/img/clients/cliente.svg" alt="Nombre del cliente" loading="lazy" width="160" height="48">
</li>
```

Ajusta el CSS de `.client` si tus logos necesitan más altura. Recuerda mantener las dos copias de cada fila del marquee (la segunda lleva `aria-hidden="true"`) para que el bucle sea continuo.

### 5. Logo y favicon

- `assets/svg/logo.svg`: logo oficial de Pear&co (wordmark apilado + punto rosa).
- `assets/svg/favicon.svg`: favicon cuadrado derivado de la marca.
- El logo está inline en `index.html` mediante el símbolo `#i-logo-pearco` para heredar el color del tema. Se usa en el header, el footer y como centro de la composición Lottie del hero.
- Si cambia el logo, actualiza los paths de ese símbolo y el archivo `assets/svg/logo.svg`.

### 6. Animación Lottie

La animación actual es propia y está en `assets/lottie/hero-animation.json`. Para usar otra:

1. Exporta tu animación desde LottieFiles o After Effects (Bodymovin) como JSON.
2. Reemplaza el archivo manteniendo el nombre, o cambia el `src` de `<lottie-player>` en `index.html`.
3. Si prefieres una animación pública, usa su URL directamente en `src`.

Debajo del Lottie hay un orbe CSS animado que actúa como fallback si el CDN o el JSON no cargan.

### 7. Formulario (Formspree)

El formulario está preparado para [Formspree](https://formspree.io/) (plan gratuito):

1. Crea una cuenta y un formulario nuevo.
2. Copia tu endpoint, con formato `https://formspree.io/f/xxxxxxxx`.
3. En `index.html`, sustituye `TU_ID`:

```html
<form id="contact-form" action="https://formspree.io/f/xxxxxxxx" method="POST">
```

Mientras siga `TU_ID`, el formulario funciona en **modo demostración**: valida los campos y ofrece un enlace `mailto:` con el mensaje ya redactado para enviarlo a `info@pearandco.es`. Así nunca es un callejón sin salida. Una vez configurado el endpoint, el envío se hace por `fetch` sin recargar la página, con mensajes de éxito y error.

Incluye un campo honeypot (`_gotcha`) y un asunto (`_subject`). Puedes añadir más campos ocultos de Formspree si los necesitas.

### 8. Contacto y redes

Busca en `index.html`:

- `+34 624 290 729` y `tel:+34624290729`
- `info@pearandco.es`
- `linkedin.com/company/pearandco`
- `instagram.com/pearandco.es`
- `wa.me/34624290729`
- `t.me/pearandco` ← **sustituye este enlace de Telegram por el real**

### 9. Dominio, SEO y Open Graph

El dominio `https://pearandco.es/` aparece en `canonical`, Open Graph, Twitter Cards, JSON-LD, `robots.txt` y `sitemap.xml`. Si cambia, actualízalo en todos esos puntos.

La imagen OG está en `assets/img/og-image.png` (1200×630). Su fuente editable es `assets/img/og-image.svg`; para regenerar el PNG:

```bash
rsvg-convert -w 1200 -h 630 assets/img/og-image.svg -o assets/img/og-image.png
```

### 10. Políticas y manifiesto

Los enlaces legales y «Manifiesto P&co» apuntan a `#` de forma intencionada. Sustitúyelos por las páginas o documentos definitivos antes de publicar.

## Despliegue en hosting compartido (FTP)

1. Conéctate por FTP/SFTP (FileZilla, Cyberduck o el gestor de tu hosting) al directorio público, normalmente `public_html/`, `www/` o `httpdocs/`.
2. Sube **el contenido** de la carpeta del proyecto, no la carpeta en sí:
   - `index.html`
   - `css/`
   - `js/`
   - `assets/`
   - `.htaccess` (opcional, ver abajo)
   - `robots.txt` y `sitemap.xml`
3. No subas `.git/`, `README.md` ni `.gitignore`.
4. Fuerza la recarga (Cmd/Ctrl + Shift + R) y comprueba:
   - que carga el CSS y el JS,
   - que la animación Lottie aparece (o el orbe de respaldo),
   - que el formulario envía,
   - que el certificado HTTPS está activo.

Con cPanel también puedes comprimir el proyecto en un `.zip`, subirlo con el Administrador de archivos y extraerlo en `public_html/`.

### `.htaccess` opcional

Incluye compresión gzip, caché de assets y cabeceras básicas de seguridad. Está protegido con `<IfModule>`, así que no rompe en servidores que no tengan esos módulos. Si tu hosting es Nginx, traslada esas reglas a la configuración del servidor.

## Minificación para producción (opcional)

El proyecto funciona sin build. Si quieres servir CSS/JS minificados:

```bash
npx clean-css-cli -o css/styles.min.css css/styles.css
npx terser js/main.js -c -m -o js/main.min.js
```

Después actualiza las referencias en `index.html`:

```html
<link rel="stylesheet" href="css/styles.min.css">
<script src="js/main.min.js" defer></script>
```

Guarda los originales para poder mantener el sitio. Si tu hosting sirve caché agresiva, añade un parámetro de versión (`styles.min.css?v=2`) al actualizar.

## Accesibilidad y rendimiento

- Skip link, navegación por teclado, `aria-expanded` en el menú y `aria-live` en el formulario.
- Contraste alto en todas las secciones; el foco visible se adapta al color de cada bloque.
- `prefers-reduced-motion`: desactiva parallax, cursor propio, marquees y transiciones.
- Imágenes con `loading="lazy"` cuando añadas logos reales.
- Iconos SVG inline y animación vectorial: sin imágenes pesadas en el hero.
- Una sola hoja de estilos y un solo JS, sin dependencias de framework.

## Checklist antes de publicar

- [ ] Sustituir `TU_ID` del formulario por el endpoint real de Formspree (mientras tanto funciona el enlace de email).
- [ ] Reemplazar los nombres de clientes por sus logos definitivos.
- [ ] Sustituir el enlace de Telegram.
- [ ] Publicar las políticas legales y el manifiesto.
- [ ] Verificar el dominio en `canonical`, OG, Twitter, JSON-LD, robots y sitemap.
- [ ] Revisar el formulario en móvil y escritorio.
- [ ] Comprobar el sitio con `prefers-reduced-motion` activado.

## Créditos

Diseño y desarrollo: [DamnDog.tech](https://damndog.tech) para Pear&co.
