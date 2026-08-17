# Exercício 02 - Workflows com múltiplas etapas

## Execução local

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite no terminal, normalmente `http://localhost:5173`.

## Verificações locais

```bash
npm run lint
npm run test
npm run build
```

Depois do push, abra a aba **Actions**. Os workflows **Build V1** e **Build V2** serão executados. No **Build V2**, os jobs devem seguir a ordem `lint`, `test` e `deploy`.
