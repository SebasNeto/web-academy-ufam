# Exercício 01 - Jest e cobertura

## Execução

```bash
npm install
npm test
```

O comando executa o teste e gera o relatório de cobertura na pasta `coverage`.

## GitHub Actions e Codecov

Crie um repositório público, conecte-o ao Codecov e adicione o token em:

`Settings > Secrets and variables > Actions > New repository secret`

Use o nome `CODECOV_TOKEN`.

Depois, publique o projeto:

```bash
git init
git add .
git commit -m "Laboratório 03 - Jest"
git branch -M master
git remote add origin LINK_DO_REPOSITORIO
git push --set-upstream origin master
```

O workflow será executado com Node.js 16 e 18 e enviará a cobertura ao Codecov.
