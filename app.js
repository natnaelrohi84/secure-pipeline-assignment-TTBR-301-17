// INTENTIONALLY VULNERABLE, for this assignment only
const express = require('express');
const app = express();

app.get('/calc', (req, res) => {
  res.send(String(eval(req.query.math)));
});

app.get('/greet', (req, res) => {
  res.send('<h1>Hello ' + req.query.name + '</h1>');
});

app.listen(3000);

// INTENTIONALLY VULNERABLE: command injection and unencrypted WebSocket
const { exec } = require('child_process');
function runPing(host) {
  exec('ping -c 1 ' + host);
}
app.get('/ping', (req, res) => {
  runPing(req.query.host);
  res.send('ok');
});
const socketUrl = 'ws://example.com/updates';

// INTENTIONALLY VULNERABLE: command injection and unencrypted WebSocket
const { exec } = require('child_process');
function runPing(host) {
  exec('ping -c 1 ' + host);
}
app.get('/ping', (req, res) => {
  runPing(req.query.host);
  res.send('ok');
});
const socketUrl = 'ws://example.com/updates';
