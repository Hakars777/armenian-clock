const express = require('express');
const moment = require('moment-timezone');
const app = express();

app.use(express.static('public'));

app.get('/api/time', (req, res) => {
  const yerevanTime = moment().tz("Asia/Yerevan").format('YYYY-MM-DD HH:mm:ss');
  res.json({ time: yerevanTime });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server started on port ${PORT}`);
});

