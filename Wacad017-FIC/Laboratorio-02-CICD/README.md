# Web Academy CI/CD - Laboratório 02

Esta entrega contém os dois exercícios do laboratório em projetos separados:

- `exercicio-01`: projeto Node.js simples com o workflow `Simple Local`;
- `exercicio-02`: projeto React/Vite fornecido na atividade com os workflows `Build V1` e `Build V2`.

Cada exercício deve ser publicado em seu próprio repositório público do GitHub para que os respectivos workflows sejam executados após o push.

## Pré-requisitos

- Git configurado com sua conta do GitHub;
- Node.js 18 ou superior;
- npm.

## Exercício 01

```bash
cd exercicio-01
npm install
npm install --save moment
node app.js
```

## Exercício 02

```bash
cd exercicio-02
npm install
npm run dev
```

O endereço local padrão do segundo projeto é `http://localhost:5173`.

Antes de publicar o segundo exercício, também é possível reproduzir localmente as etapas dos workflows:

```bash
npm run lint
npm run test
npm run build
```

Os arquivos de workflow estão em `.github/workflows` dentro de cada projeto.
