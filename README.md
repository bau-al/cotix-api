# cotix-api

API hecha con Bun y Hono para consultar las cotizaciones del dólar en Argentina, el histórico del dólar blue y los feriados bancarios del año.

## Cómo correrlo

Necesitás tener instalado [Bun](https://bun.sh/).

1. Cloná el repositorio e instalá las dependencias:

```bash
git clone https://github.com/bau-al/cotix-api.git
cd cotix-api
bun install
```

2. Levantá el servidor en modo desarrollo (con hot reload):

```bash
bun run dev
```

Por defecto queda escuchando en `http://localhost:3000`.

3. Si querés chequear tipos con TypeScript:

```bash
bun run typecheck
```

## Endpoints

Todas las rutas de la API están bajo `/api`.

### `GET /api/cotizaciones`

Devuelve las cotizaciones actuales del dólar (oficial, blue, MEP, CCL, tarjeta, etc., según lo publicado por la fuente).

Ejemplo de respuesta:

```json
[
  {
    "nombre": "Dólar blue",
    "compra": 1200,
    "venta": 1220
  }
]
```

### `GET /api/blue-historico/:medida`

Devuelve la serie histórica del dólar blue. El parámetro `:medida` combina un número con la unidad de tiempo:

- `Y`: años (por ejemplo, `/api/blue-historico/5Y`)
- `M`: meses (por ejemplo, `/api/blue-historico/6M`)
- `D`: días (por ejemplo, `/api/blue-historico/30D`)

Tené en cuenta que aunque el endpoint acepta cualquier número, los datos históricos llegan como máximo hasta 2011.

Ejemplo de respuesta:

```json
[
  {
    "x": "2024-01-02",
    "y": 1005
  }
]
```

### `GET /api/feriados`

Devuelve los feriados bancarios del año en curso.

Ejemplo de respuesta:

```json
[
  {
    "fecha": "01 ene 2026",
    "nombre": "Año nuevo"
  }
]
```

### Rutas web

También existen `GET /` y `GET /about`, que sirven los archivos estáticos de `src/frontend/`. Por ahora son solo plantillas HTML base en desarrollo.

## Cómo funciona

- **Cotizaciones (`src/api/fetchCotizacion.api.ts`)**: hace scraping sobre DolarHoy usando Cheerio. Si esa fuente falla, cae a un fallback que saca los datos de La Nación. En el proveedor principal `compra` y `venta` son números o `null`; en el fallback, cuando falta algún dato, devuelve `"no data"`.
- **Histórico blue (`src/api/fetchHistorico.api.ts`)**: traduce el parámetro `:medida` (`Y`, `M`, `D`) al formato que espera DolarHoy (`anios_`, `meses_`, `dias_`) y reenvía el JSON que responde su endpoint histórico.
- **Feriados (`src/api/fetchFeriados.api.ts`)**: para evitar pegarle siempre a la página del BCRA, primero intenta leer `data/feriados.json`. Si el archivo no existe o falla la lectura, scrapea la tabla del BCRA, guarda el resultado en `data/feriados.json` y lo devuelve. Para refrescar los feriados cuando cambia el año, alcanza con borrar ese archivo y volver a pedir `/api/feriados`.
- **Errores (`src/index.ts`)**: cualquier error no manejado se loguea en consola y responde HTTP `500` con `{ "error": "<mensaje>" }`.

## Estructura del proyecto

```text
cotix-api/
├── data/
│   └── feriados.json          # Cache local de feriados bancarios
├── src/
│   ├── api/
│   │   ├── fetchCotizacion.api.ts
│   │   ├── fetchFeriados.api.ts
│   │   └── fetchHistorico.api.ts
│   ├── frontend/              # Plantillas HTML/CSS/JS (en progreso)
│   │   ├── global/
│   │   │   ├── global.js
│   │   │   └── main.css
│   │   ├── about.html
│   │   └── index.html
│   ├── routes/
│   │   └── router.api.ts
│   └── index.ts
├── package.json
└── tsconfig.json
```

## Dependencias

**Principales:**
- `hono` (`^5.0.3`): framework HTTP y manejo de rutas.
- `@hono/bun` (`^1.0.2`): adaptador y `serveStatic` para Bun.
- `cheerio` (`^1.2.0`): parseo de HTML y scraping.

**Desarrollo / peer:**
- `@types/bun` (`latest`)
- `typescript` (`^7`)

## Fuentes de datos

- [DolarHoy](https://dolarhoy.com) — cotizaciones actuales e histórico del dólar blue.
- [La Nación](https://www.lanacion.com.ar/dolar-hoy/) — fallback para cotizaciones.
- [BCRA](https://www.bcra.gob.ar/consulta-feriados-bancarios/) — feriados bancarios.

## Cosas por mejorar

- Limitar el rango de `:medida` en `/api/blue-historico` para validar años/meses/días fuera de lo disponible (los datos arrancan en 2011) y manejar parámetros inválidos con un error más claro.
- Terminar de unificar el formato de respuesta entre DolarHoy y el fallback de La Nación (por ejemplo, evitar mezclar `null` y `"no data"`).
- Armar las vistas de `src/frontend/`.
