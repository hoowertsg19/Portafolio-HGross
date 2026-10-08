# Portafolio de Hoowerts Gross

Portafolio bilingüe (ES/EN) de Hoowerts Gross, estudiante de Ingeniería en Sistemas y desarrollador de software junior.

[Ver el portafolio público](https://portafolio-h-gross.vercel.app)

## Base original y aporte en esta adaptación

El diseño y la estructura inicial proceden del [portafolio de Emeric Guyon](https://github.com/emricooo/portfolio-emeric-guyon). Se conservan como base su composición visual, el hero con fondo de código, las animaciones de scroll con GSAP, el desplazamiento con Lenis y el cambio de tema claro/oscuro.

Sobre esa base, esta versión incorpora las siguientes modificaciones para el portafolio de Hoowerts Gross:

- **Identidad y contenido:** sustitución de los textos, fotografía, enlaces de contacto y recursos del autor original; incorporación de educación, certificaciones y los proyectos académicos UAM Connect y SistemaPOS-ERP. Los proyectos expuestos son distintos de la implementación de este sitio.
- **Idiomas:** adaptación de francés/inglés a español/inglés, con navegación y contenido traducidos.
- **Stack interactivo:** incorporación de una esfera de tecnologías (`SkillSphere`) con arrastre, navegación por teclado, control de pausa, estados sincronizados con el listado de skills y soporte para movimiento reducido. El catálogo incluye Spring Boot, Laravel y Jetpack Compose.
- **Presentación de proyectos:** incorporación de un carrusel con profundidad (`DepthCarousel`), navegación táctil y por teclado, controles de reproducción y adaptación a pantallas pequeñas.
- **Fotografía y branding:** ajuste del componente de retrato al formato de la fotografía personal, personalización de favicon e iconos de aplicación y generación de imágenes Open Graph en ES/EN.
- **Currículum:** publicación de CV actualizados en español e inglés y tarjeta de descarga responsive en “Sobre mí”, que prioriza el idioma activo.
- **Configuración y despliegue:** actualización a Nuxt 4, adaptación de SEO, sitemap y datos estructurados a la identidad actual, configuración del formulario de contacto mediante Resend y variables de entorno, y retirada de analítica y recursos heredados que no corresponden a este portafolio.

El historial permite revisar estas modificaciones en los commits [de personalización](https://github.com/hoowertsg19/Portafolio-HGross/commit/f79efd04569eec2c33b0c7209bea967b6708d68e), [del stack interactivo](https://github.com/hoowertsg19/Portafolio-HGross/commit/3ca276e5ba0a1908d63f17c74de52f1288bbf594) y [del CV bilingüe](https://github.com/hoowertsg19/Portafolio-HGross/commit/1fc1d0e9d6df39646710909baef0635b789b41dd).

## Tecnologías

- Nuxt 4 y Vue 3
- TypeScript
- Tailwind CSS 4
- GSAP y Lenis
- Nuxt Image, Nuxt Fonts e i18n

## Desarrollo local

```bash
npm install
npm run dev
```

La aplicación se inicia en `http://localhost:3000`.

Para una compilación de producción:

```bash
npm run build
```

## Configuración

Copia `.env.example` como `.env` y completa las variables necesarias:

- `NUXT_PUBLIC_SITE_URL`: dominio público usado por SEO y sitemap.
- `RESEND_API_KEY`: credencial del formulario de contacto.
- `CONTACT_FROM_EMAIL`: remitente verificado en Resend.
- `CONTACT_TO_EMAIL`: correo que recibe los mensajes.

## Currículum

Los currículums se publican como archivos estáticos y no requieren variables de entorno:

- Español: `/pdf/Hoowerts_Gross_CV_ES.pdf`
- Inglés: `/pdf/Hoowerts_Gross_CV_EN.pdf`

## Autoría y licencia

La base original de Emeric Guyon se utiliza bajo la licencia MIT. Se conserva su aviso de copyright y se añade el correspondiente a las modificaciones de Hoowerts Gross en [LICENSE](LICENSE). La identidad, información personal y proyectos presentados corresponden a Hoowerts Gross; las tecnologías y sus marcas pertenecen a sus respectivos titulares.
