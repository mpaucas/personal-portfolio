# Portafolio de Michael Paucas

Sitio personal construido con **React 18**, **Vite 7**, **React Bootstrap** y un pequeño servicio **Express** para el formulario de contacto.

## Contenido

- **Inicio**: presentación y roles.
- **Habilidades**: frontend, backend, bases de datos y herramientas.
- **Proyectos**: selección de aplicaciones reales, con enlaces a demo o código cuando es público.
- **Contacto**: formulario que envía correos vía SMTP.

## Desarrollo

Requiere Node.js 20+.

```sh
npm install
cp .env.example .env
npm run dev
```

El frontend queda en `http://localhost:5173`. El API de contacto se levanta aparte:

```sh
npm run server
```

Configura `VITE_API_URL=http://localhost:5000` en `.env` para que el formulario apunte al API.

## Build

```sh
npm run build
npm run preview
```

Genera `dist/`, listo para publicar en cualquier hosting estático.

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `VITE_API_URL` | URL del API de contacto. Vacía si comparte dominio. |
| `CONTACT_TO` | Correo que recibe los mensajes. |
| `SMTP_HOST` / `SMTP_PORT` | Servidor SMTP. |
| `SMTP_USER` / `SMTP_PASS` | Credenciales SMTP (usa una contraseña de aplicación). |

> Las variables `VITE_*` se incluyen en el bundle del navegador; no guardes secretos ahí.

## Despliegue

El workflow `.github/workflows/deploy.yml` publica el sitio en **GitHub Pages** en cada push a `master`:

https://mpaucas.github.io/personal-portfolio/

GitHub Pages solo aloja sitios estáticos, así que el formulario de contacto requiere desplegar `server.js` en otro servicio (Render, Railway, Vercel, etc.) y apuntar `VITE_API_URL` a esa URL.
