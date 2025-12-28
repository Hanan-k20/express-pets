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

//Muddlewere:
const morgan = require('morgan');

app.use(morgan('dev'));
app.use(express.json());

// Routes go here

app.listen(3000, () => {
  console.log('The express app is ready!');
});
