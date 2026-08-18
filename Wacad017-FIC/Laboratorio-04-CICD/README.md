# Web Academy CI/CD - Laboratório 04

## Execução local

```bash
npm install
npm run lint
npm run start
```

Acesse `http://localhost:8080`.

## Execução com Docker

```bash
docker build . --tag web_app
docker run --rm -it -p 8080:8080 web_app
```

Acesse novamente `http://localhost:8080`.

## Docker Compose

```bash
cp .env.example .env
```

Depois execute:

```bash
docker compose up -d
docker compose ps
```
