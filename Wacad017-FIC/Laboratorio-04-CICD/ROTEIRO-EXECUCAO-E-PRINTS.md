# Roteiro de execução e prints - Laboratório 04

## Evidência 1 - Aplicação local

```bash
npm install
npm run start
```

Abra `http://localhost:8080` e registre o terminal junto com a página `Bem vindos ao WebAcademy!!`.

## Evidência 2 - Imagem Docker

```bash
docker build . --tag web_app
docker images
docker run --rm -it -p 8080:8080 web_app
```

Registre o build concluído, a imagem `web_app` e a página aberta em `localhost:8080`.

## Evidência 3 - Condicional após falha do lint

Para reproduzir a primeira etapa do PDF, remova temporariamente do início de `app.js`:

```javascript
/* eslint-env node */
```

Faça commit e push. No GitHub Actions, abra o job `lint` e registre a etapa `Lint` com erro e a etapa `check-lint` executando `Codigo precisa ser revisto!!`.

## Evidência 4 - Correção do lint

Restaure a diretiva no início de `app.js`, faça novo commit e push. Registre a etapa `Lint` concluída e `check-lint` ignorada.

## Evidência 5 - Docker Hub

Configure `DOCKERHUB_USERNAME` e `DOCKERHUB_TOKEN` nos segredos do repositório. Faça novo push e registre o job `build_docker` concluído.

No Docker Hub, abra `My Hub > Repositories > webacademy > Tags` e registre a tag `latest`.

## Evidência opcional - Google Cloud Run

Se realizar a parte opcional, registre o job `Setup Gcloud Account`, o serviço `wacicd` no Cloud Run e a aplicação aberta pela URL pública.
