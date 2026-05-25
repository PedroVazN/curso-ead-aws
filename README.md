# curso-ead-aws

Projeto da atividade AWS Academy: EC2 + RDS (MySQL) + IoT Core (MQTT).

Aplicação Node.js que:
- Assina mensagens MQTT no AWS IoT Core
- Grava temperaturas no RDS
- Expõe API HTTP em `/medicoes` (porta 3334)

Baseado em [ist-projetos-ti/curso-ead-aws](https://github.com/ist-projetos-ti/curso-ead-aws).

## Configuração

1. Copie `config.example.js` para `config.js` e preencha endpoints e senhas.
2. Coloque os certificados IoT na raiz do projeto:
   - `certificado.crt`
   - `chaveprivada.key`
   - `rootCA.pem`
3. Crie a tabela `medicoes-temperatura` no RDS (ver tutorial).

## Executar

```bash
npm install
npm start
```

API: `http://localhost:3334/medicoes`

## Estrutura

```
├── config.js          (não versionado — use config.example.js)
├── knexfile.js
├── src/
│   ├── app.js
│   ├── routes.js
│   ├── database/
│   └── controllers/
```
