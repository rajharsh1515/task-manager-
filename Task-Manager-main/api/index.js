const express = require('express');
const connectDB = require('../Task-Manager-main/db/connect');
require('dotenv').config({ path: require('path').resolve(__dirname, '../Task-Manager-main/.env') });
const tasks = require('../Task-Manager-main/routes/tasks');
const notFound = require('../Task-Manager-main/middleware/not-found');
const errorHandlerMiddleware = require('../Task-Manager-main/middleware/error-handler');

const app = express();

app.use(express.static('public'));
app.use(express.json());
app.use('/api/v1/tasks', tasks);
app.use(notFound);
app.use(errorHandlerMiddleware);

let isConnected = false;

module.exports = async (req, res) => {
  if (!isConnected) {
    await connectDB(process.env.MONGO_URI);
    isConnected = true;
  }
  app(req, res);
};
