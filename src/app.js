const express = require('express');
const routes = require('./routes');
const awsIot = require('aws-iot-device-sdk');
const controller = require('./controllers/controller');
const config = require('../config');

const device = awsIot.device({
  keyPath: config.iot.keyPath,
  certPath: config.iot.certPath,
  caPath: config.iot.caPath,
  clientId: config.iot.clientId,
  host: config.iot.host,
});

device.on('connect', function () {
  console.log('connected');
  device.subscribe(config.iot.topic);
});

device.on('message', function (topic, payload) {
  console.log('message', topic, payload.toString());
  controller.registry(payload.toString());
});

const app = express();
app.use(routes);

app.listen(3334, () => console.log('Servidor rodando'));
