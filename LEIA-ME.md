# Projeto AWS — pronto para você

## O que você faz (só 2 coisas no PC)

### 1) Colar os 3 certificados nesta pasta

Copie para `curso-ead-aws-master` e deixe com estes nomes:

| Arquivo que você baixou da AWS | Renomear para |
|--------------------------------|---------------|
| Certificado do dispositivo     | `certificado.crt` |
| Chave privada                  | `chaveprivada.key` |
| Root CA 1 (RSA 2048)           | `rootCA.pem` |
| Certificado do dispositivo (`*-certificate.pem.crt`) | `certificado.crt` |

> Se faltar `certificado.crt`, leia `CERTIFICADO-FALTANDO.txt`.

### 2) Editar o arquivo `config.js`

Abra `config.js` e troque **apenas** estas 3 linhas pelos seus valores do bloco de notas:

- `COLE_SEU_ENDPOINT_IOT_AQUI` → endpoint do IoT (ex.: `abc123-ats.iot.us-east-1.amazonaws.com`)
- `COLE_SEU_ENDPOINT_RDS_AQUI` → endpoint do RDS (ex.: `database-curso-aws.xxx.rds.amazonaws.com`)
- `COLE_SUA_SENHA_RDS_AQUI` → senha do usuário `admin` do RDS

**Não** coloque `https://` no endpoint.

---

## Copiar para a EC2

1. Conecte na EC2 por **Área de Trabalho Remota**.
2. Copie a pasta inteira `curso-ead-aws-master` do seu PC.
3. Cole em: `C:\Users\Administrator\curso-ead-aws-master`

---

## Na EC2 (uma vez só)

1. Desative o **Firewall** do Windows (temporário, lab).
2. Instale **Node.js LTS**: https://nodejs.org/
3. Instale **VS Code**: https://code.visualstudio.com/ (marque *Add to PATH*)
4. Abra **CMD**:

```cmd
cd C:\Users\Administrator\curso-ead-aws-master
code .
```

5. No terminal do VS Code:

```cmd
npm install
npm start
```

### Deve aparecer:

```
Servidor rodando
connected
```

Minimize o VS Code e **não feche** o terminal.

---

## Testar

- **MQTTBox** (no seu PC): publicar `{"temperatura": "35.4"}`
- **Navegador**: `http://SEU_IP_EC2:3334/medicoes`

---

## Estrutura final da pasta

```
curso-ead-aws-master\
├── certificado.crt      ← você cola
├── chaveprivada.key     ← você cola
├── rootCA.pem           ← você cola
├── config.js            ← você edita (3 valores)
├── knexfile.js
├── package.json
└── src\
    ├── app.js
    └── controllers\controller.js
```
