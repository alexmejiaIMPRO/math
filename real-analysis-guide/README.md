# Guia de Analisis Real

Este proyecto publica la guia en una imagen Docker usando `VitePress` para compilar el sitio y `nginx` para servir el resultado estatico.

## Levantar con Docker

```bash
docker build -t guia-analisis-real .
docker run --rm -p 31416:80 guia-analisis-real
```

Luego abre `http://localhost:31416`.

## Levantar con Docker Compose

```bash
docker compose up --build
```

Luego abre `http://localhost:31416`.

## Desarrollo local sin Docker

```bash
npm install
npm run docs:dev
```
