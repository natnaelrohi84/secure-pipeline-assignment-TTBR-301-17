const express = require('express');
const app = express();
app.disable('x-powered-by');

app.get('/greet', (req, res) => {
  res.json({ message: 'Hello ' + String(req.query.name || 'guest') });
});

app.listen(3000);
