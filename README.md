# Sweet Candy — Next.js

Tienda web de dulces artesanales para familias, regalos y eventos. Proyecto con **Next.js 15**, **App Router** y **TypeScript**.

## Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Inicio con hero, productos destacados, ventajas y estadísticas |
| `/productos` | Catálogo completo |
| `/nosotros` | Historia y valores |
| `/galeria` | Galería visual |
| `/contacto` | Formulario de contacto con validación |
| `/admin` | Panel de administración (demo) |
| `/admin/productos` | Gestión de productos |
| `/admin/pedidos` | Listado de pedidos |
| `/admin/mensajes` | Mensajes del formulario |

## Admin (demo)

- URL: [http://localhost:3000/admin](http://localhost:3000/admin)
- Contraseña: `sweet2026`

## Desarrollo

**Importante (WAMP):** Next.js no se abre con `http://localhost/practica`. Debes ejecutar Node y entrar en **http://localhost:3000**.

```bash
cd c:\wamp64\www\practica
npm install
npm run dev
```

En Windows también puedes hacer doble clic en `iniciar-dev.bat`.

Cuando veas `✓ Ready` en la terminal, abre [http://localhost:3000](http://localhost:3000).

### Si el puerto 3000 está ocupado

Cierra otras ventanas con `npm run dev` o ejecuta:

```powershell
npx kill-port 3000
npm run dev
```

Si Next.js usa el puerto 3001, abre **http://localhost:3001**.

## Build

```bash
npm run build
npm start
```

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Lucide React (iconos)

## Nota

El HTML original de práctica está en `legacy/practica.html`.
