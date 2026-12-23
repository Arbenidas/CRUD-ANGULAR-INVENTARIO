# Inventory CRUD with Angular

Inventory front end built with Angular 19 to practice standalone components, routing and HTTP calls to a REST API.

## What it does

- Lists the products with their price and stock.
- Adds, edits and deletes products.

## Routes

| Route | Screen |
|---|---|
| `/productos` | Product list |
| `/agregar-producto` | New product |
| `/editar-producto/:id` | Edit product |

## Run it

```bash
npm install
npm start
```

It expects a REST API at `http://localhost:8080/inventario-app/productos`. The API is not part of this repository, and its address is in `src/app/producto.service.ts`.
