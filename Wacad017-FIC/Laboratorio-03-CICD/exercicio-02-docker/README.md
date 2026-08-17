# Exercício 02 - Docker e GitHub Actions

## Execução local

```bash
npm install
npm run start
```

Acesse `http://localhost:3000`.

## Execução com Docker

```bash
docker build . --tag web_app
docker run --rm -it -p 3000:3000 web_app
```

Acesse novamente `http://localhost:3000`.

## Docker Compose

Copie o arquivo de exemplo e informe seu usuário do Docker Hub:

```bash
cp .env.example .env
```

Edite a variável `DOCKERHUB_USERNAME` no arquivo `.env` e execute:

```bash
docker compose up -d
```

Nesse modo, acesse `http://localhost`.

## Configuração do GitHub

Crie um repositório público e adicione os seguintes segredos em `Settings > Secrets and variables > Actions`:

- `DOCKERHUB_USERNAME`: seu usuário do Docker Hub;
- `DOCKERHUB_TOKEN`: token de acesso gerado no Docker Hub.

Depois, publique o projeto:

```bash
git init
git add .
git commit -m "Laboratório 03 - Docker"
git branch -M master
git remote add origin LINK_DO_REPOSITORIO
git push --set-upstream origin master
```

O workflow criará e publicará a imagem `SEU_USUARIO/webacademy:latest`.
