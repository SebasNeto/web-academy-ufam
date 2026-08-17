## Execução local

```bash
npm install
npm install --save moment
node app.js
```

## Publicação no GitHub

Crie um repositório público vazio e execute:

```bash
git init
git add .
git commit -m "first commit"
git branch -M master
git remote add origin 
git push --set-upstream origin master
```

Depois do push, abra a aba **Actions** do repositório e confira a execução do workflow **Simple Local**.
