//dotenv
const dotenv = require('dotenv');
dotenv.config();

// express
const express = require('express');
const app = express();

//mongoose
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});
//controllers
const morgan = require('morgan');
const trackCtrl=require('./controllers/Track')
//Muddlewere:
app.use(morgan('dev'));
app.use(express.json());

// Routes go here
app.use('/tracks',trackCtrl)

app.listen(3000, () => {
  console.log('The express app is ready!');
});
