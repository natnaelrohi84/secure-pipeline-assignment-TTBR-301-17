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
