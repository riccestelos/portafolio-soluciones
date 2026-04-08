# Portafolio de Soluciones

Aplicación web tipo catálogo comercial para mostrar, administrar y compartir soluciones.

## Funcionalidades
- Catálogo visual de soluciones
- Vista detalle tipo ficha comercial
- Alta, edición y eliminación de soluciones
- Búsqueda por nombre
- Filtro por categoría
- CTA comercial por WhatsApp y correo

## Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- Persistencia: archivo JSON local

## Ejecutar localmente
```bash
npm install
npm start
```

La app corre en:
`http://localhost:3000`

## Publicar en Render
1. Subir este proyecto a GitHub
2. Crear un nuevo Web Service en Render
3. Configurar:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Esperar el deploy
5. Compartir la URL pública

## Nota importante
Esta versión usa persistencia en archivo JSON local, por lo que es ideal para demo rápida, pero no para producción compartida de largo plazo.
