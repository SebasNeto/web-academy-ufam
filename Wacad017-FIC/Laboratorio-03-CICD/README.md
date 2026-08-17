# Web Academy CI/CD - Laboratório 03

## Exercício 01

```bash
npm install
npm test
```

Antes do push, configure no repositório o segredo `CODECOV_TOKEN`.

## Exercício 02

```bash
cd exercicio-02-docker
npm install
npm run start
```

A aplicação estará em `http://localhost:3000`.

Para executar em contêiner:

```bash
docker build . --tag web_app
docker run --rm -it -p 3000:3000 web_app
```

Antes do push, configure no repositório os segredos `DOCKERHUB_USERNAME` e `DOCKERHUB_TOKEN`.
