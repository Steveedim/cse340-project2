const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const { initDb } = require('./database/connect');

app.use(cors());
app.use(express.json());

app.use('/movies', require('./routes/movies'));

const port = process.env.PORT || 3000;

initDb((err) => {
  if (err) {
    console.log(err);
  } else {
    app.listen(port, () => {
      console.log(`Connected to DB and listening on port ${port}`);
    });
  }
});