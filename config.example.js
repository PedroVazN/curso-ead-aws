// Copie para config.js e preencha com seus valores da AWS.

module.exports = {
  iot: {
    host: 'COLE_SEU_ENDPOINT_IOT_AQUI',
    clientId: 'sensor-temperatura',
    topic: '$aws/things/sensor-temperatura/shadow/update',
    keyPath: 'chaveprivada.key',
    certPath: 'certificado.crt',
    caPath: 'rootCA.pem',
  },
  database: {
    host: 'COLE_SEU_ENDPOINT_RDS_AQUI',
    user: 'admin',
    password: 'COLE_SUA_SENHA_RDS_AQUI',
    database: 'monitoramento_iot',
  },
  table: 'medicoes-temperatura',
};
