# HTTP Craft

**Códigos de estado HTTP en versión Minecraft.** Solicita un código soportado y recibe una imagen temática lista para usar en tu proyecto, página de error o documentación.

- **Imágenes:** PNG y SVG
- **Formato adicional:** JSON
- **Autenticación:** no requiere API key ni registro
- **Backend:** NestJS
- **Despliegue:** Vercel serverless o Render

## Uso rápido

**URL base:** `https://https-craft.onrender.com`. Si despliegas en otro dominio, sustituye esta dirección por la URL pública de tu servicio.

```text
https://https-craft.onrender.com/404
https://https-craft.onrender.com/404.png
https://https-craft.onrender.com/404.svg
https://https-craft.onrender.com/codes.json
```

### HTML

```html
<img src="https://https-craft.onrender.com/404.png" alt="Error 404" />
```

### Markdown

```markdown
![Error 404](https://https-craft.onrender.com/404.svg)
```

### cURL

```bash
curl -o 404.png https://https-craft.onrender.com/404.png
curl https://https-craft.onrender.com/codes.json
```

### JavaScript

```js
const response = await fetch('https://https-craft.onrender.com/codes.json');

if (!response.ok) {
  throw new Error(`No se pudo cargar la lista: ${response.status}`);
}

const codes = await response.json();
console.log(codes);
```

## API

Todas las rutas aceptan `GET`. Los códigos disponibles son los registrados en [`public/codes.json`](public/codes.json); actualmente hay 30.

| Ruta                | Descripción                             | Content-Type       |
| ------------------- | --------------------------------------- | ------------------ |
| `/{código}`         | Imagen PNG, por ejemplo `/404`          | `image/png`        |
| `/{código}.png`     | Imagen PNG explícita                    | `image/png`        |
| `/{código}.svg`     | Imagen SVG escalable                    | `image/svg+xml`    |
| `/codes.json`       | Catálogo completo de códigos soportados | `application/json` |
| `/`                 | Página web principal                    | `text/html`        |
| `/img/{código}.png` | Asset PNG original                      | `image/png`        |
| `/img/{código}.svg` | Asset SVG original                      | `image/svg+xml`    |

### Errores

Un código no soportado o una imagen inexistente devuelve `404`. Ejemplo:

```json
{
  "message": "No existe una imagen para 999",
  "error": "Not Found",
  "statusCode": 404
}
```

### Formato de `/codes.json`

Cada elemento contiene:

```json
[
  {
    "code": 404,
    "name": "Not Found",
    "description": "Textura no encontrada: el clásico morado y negro.",
    "icon": "missing",
    "svg": "/img/404.svg",
    "png": "/img/404.png"
  }
]
```

- `code`: código HTTP numérico.
- `name`: nombre del código.
- `description`: descripción temática.
- `icon`: nombre del icono.
- `svg`: ruta del asset SVG.
- `png`: ruta del asset PNG.

## PNG o SVG

- **PNG:** recomendado para compatibilidad, README, redes sociales y sistemas sin soporte SVG.
- **SVG:** recomendado para escalar sin perder calidad y reducir tamaño.

## Desarrollo local

Requisitos: **Node.js 20.19+, 22.12+ o 23+**.

```bash
git clone https://github.com/Maurux01/HTTPS-craft.git
cd HTTPS-craft
npm install
npm run start:dev
```

Abre `http://localhost:3000/404`. Sin `PORT`, el servidor escucha en el puerto `3000`. Si `PORT` está definido, se utiliza su valor; en plataformas de despliegue suele configurarse automáticamente.

### Scripts

```bash
npm run start:dev   # desarrollo con recarga
npm run start:prod  # servidor compilado
npm run build       # compilar
npm run lint        # lint
npm test -- --runInBand
npm run test:e2e
```

## Despliegue

No hay **variables de entorno obligatorias**, ni base de datos ni secretos. No subas `.env`, `.env.local`, `.env.production`, `.env.development`, claves ni tokens. El repositorio los excluye mediante `.gitignore`, pero debes revisar `git status` antes de hacer commit.

### Vercel

El archivo [`vercel.json`](vercel.json) apunta al handler serverless [`api/index.ts`](api/index.ts).

1. Haz commit y push de una rama.
2. Importa `Maurux01/HTTPS-craft` en [Vercel](https://vercel.com/new).
3. Selecciona la rama y carpeta raíz `.`.
4. Despliega sin añadir variables de entorno.

### Render

1. Crea un **Web Service** en [Render](https://render.com/dashboard).
2. Conecta `Maurux01/HTTPS-craft`.
3. Selecciona tu rama.
4. Configura:

```text
Build Command: npm run build
Start Command: npm run start:prod
```

Render proporciona `PORT`; no debes asignarlo manualmente. Tu ordenador puede permanecer apagado porque el proceso se ejecuta en el servicio desplegado.

## Estructura

```text
api/index.ts                 Handler serverless
public/codes.json            Catálogo HTTP
public/img/                  Imágenes PNG y SVG
public/index.html            Página principal
src/app.module.ts            Módulo raíz de NestJS
src/main.ts                  Servidor Node.js
src/codes/codes.controller.ts  Endpoints HTTP
src/codes/codes.service.ts     Consulta del catálogo
src/codes/                   Controlador, servicio y tests
src/images/                  Controlador de imágenes
src/status/                  Controlador de estado
test/                        Pruebas e2e
vercel.json                  Configuración de Vercel
```

## Contribuir

1. Crea una rama: `git checkout -b feature/nuevo-codigo`.
2. Agrega `{código}.png` y `{código}.svg` en `public/img/`.
3. Registra el código en `public/codes.json` con sus campos requeridos.
4. Ejecuta `npm run lint`, `npm test -- --runInBand`, `npm run test:e2e` y `npm run build`.
5. Abre un Pull Request.

Este es un proyecto de fans; no está afiliado a Mojang. Proyecto original por [@Maurux01](https://github.com/Maurux01).
