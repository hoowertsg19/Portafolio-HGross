# Portafolio de Hoowerts Gross

Portafolio bilingüe (ES/EN) de Hoowerts Gross, estudiante de Ingeniería en Sistemas y desarrollador de software junior.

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

Este portafolio es una adaptación del [portafolio original de Emeric Guyon](https://github.com/emricooo/portfolio-emeric-guyon). La identidad, textos, proyectos, recursos visuales y personalizaciones actuales pertenecen a Hoowerts Gross.
