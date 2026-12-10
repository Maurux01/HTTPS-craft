# http.craft ⛏️

Códigos de estado HTTP, versión Minecraft. Pide el código que quieras y recibe su imagen temática, lista para usar en tu proyecto, tu página de error o tu README.

🌐 **URL base:** https://http-craft-api.vercel.app

---

## Uso rápido

Agrega el código HTTP al final de la URL base:

```
https://http-craft-api.vercel.app/404
```

No necesitas API key, registro ni instalación.

## Endpoints

| Ruta | Descripción | Respuesta |
|------|-------------|-----------|
| `/{código}` | Imagen del código (ej. `/404`) | PNG |
| `/{código}.png` | Imagen en formato PNG | PNG |
| `/{código}.svg` | Imagen en formato SVG (escalable) | SVG |
| `/codes.json` | Lista completa de códigos disponibles | JSON |

## Ejemplos

### En HTML

```html
<img src="https://http-craft-api.vercel.app/404.png" alt="Error 404">
```

### En Markdown

```markdown
![404](https://http-craft-api.vercel.app/404.svg)
```

### Con cURL

```bash
# Descargar la imagen
curl -o 404.png https://http-craft-api.vercel.app/404.png

# Ver la lista de códigos
curl https://http-craft-api.vercel.app/codes.json
```

### Con JavaScript

```js
const res = await fetch("https://http-craft-api.vercel.app/codes.json");
const codes = await res.json();
console.log(codes);
```

### Como página de error personalizada

```html
<!-- 404.html -->
<h1>Página no encontrada</h1>
<img src="https://http-craft-api.vercel.app/404.svg" alt="404">
```

## Formato de `/codes.json`

Devuelve la lista completa de códigos soportados.

```json
// TODO: pega aquí un fragmento real de codes.json
```

## ¿PNG o SVG?

- **PNG**: ideal para README, redes sociales y lugares donde no se admite SVG.
- **SVG**: se ve nítido en cualquier tamaño y pesa menos.

## Estructura del proyecto

```
├── img/           # Imágenes de cada código
├── codes.json     # Lista de códigos HTTP
├── index.html     # Página principal
├── _headers       # Cabeceras HTTP
├── _redirects     # Reglas de redirección
└── vercel.json    # Configuración de despliegue
```

## Correr en local

```bash
git clone https://github.com/Maurux01/HTTPS-craft.git
cd HTTPS-craft
npx serve .
```

## Despliegue

El proyecto está pensado para desplegarse en [Vercel](https://vercel.com). Importa el repositorio y la configuración de `vercel.json` se aplica automáticamente.

## Contribuir

1. Haz un fork del repositorio
2. Crea una rama: `git checkout -b feature/nuevo-codigo`
3. Agrega tu imagen en `img/` y regístrala en `codes.json`
4. Haz commit y abre un Pull Request

## Autor

Hecho por [@Maurux01](https://github.com/Maurux01)
