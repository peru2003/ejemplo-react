# Online Shoppy

Aplicación web de demostración para una tienda de objetos musicales, construida
con React, Vite y Bootstrap.

## Funcionalidades

- Catálogo adaptable a móvil y escritorio, con filtros por categoría y búsqueda.
- Bolsa de compra con cantidades, subtotal y navegación entre catálogo y compra.
- Formulario de entrega con validación del navegador y confirmación de pedido.
- Radio en directo con controles de reproducción y volumen.
- Formulario de novedades con validación de correo.

## Estructura del front-end

- `src/App.jsx`: estado de la tienda y composición de la página.
- `src/components/`: encabezado, catálogo, tarjetas de producto, secciones y controles reutilizables.
- `src/data/products.js`: catálogo y categorías de la tienda.

Repositorio indicado para el proyecto: https://github.com/peru2003/ejemplo-react

El flujo de compra es únicamente una demostración de interfaz: no procesa pagos,
no envía pedidos y no guarda los datos de entrega en un servidor.

## Iniciar el proyecto

Requiere Node.js y npm.

```sh
npm install
npm run dev
```

## Comprobaciones

```sh
npm run lint
npm run build
```
