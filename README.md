# Portafolio de Michael Paucas

Sitio personal construido con **React**, **React Bootstrap** y un pequeño servicio **Express** para el formulario de contacto.

## Contenido

- **Inicio**: presentación y roles.
- **Habilidades**: frontend, backend, bases de datos y herramientas.
- **Proyectos**: selección de aplicaciones reales, con enlaces a demo o código cuando es público.
- **Contacto**: formulario que envía correos vía SMTP.

## Desarrollo

Requiere Node.js 18+.

```sh
npm install
cp .env.example .env
npm start
```

El frontend queda en `http://localhost:3000` y el API de contacto en `http://localhost:5000` (configurado con `proxy`).

Para levantar también el servidor de correo:

```sh
npm run server
```

## Build

```sh
npm run build
```

Genera la carpeta `build/` lista para desplegar en cualquier hosting estático.

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `REACT_APP_API_URL` | URL del API de contacto. Vacía si comparte dominio. |
| `CONTACT_TO` | Correo que recibe los mensajes. |
| `SMTP_HOST` / `SMTP_PORT` | Servidor SMTP. |
| `SMTP_USER` / `SMTP_PASS` | Credenciales SMTP (usa una contraseña de aplicación). |
| `REACT_APP_MAILCHIMP_*` | Integración opcional de Mailchimp. |

> Las variables `REACT_APP_*` se incluyen en el bundle del navegador; no guardes secretos ahí.
