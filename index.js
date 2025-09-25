// dotenv configuration for environment variables
require('dotenv').config();
const express = require('express');
// database and routes imports
const { connectDB, closeDB } = require('./db');
const usersRouter = require('./routes/users');

const app = express();
const port = process.env.PORT || 3000;

async function startServer() {
  try {
    await connectDB();
    // connects the db and starts the server and go to chekc routes about users
    // this will give the result of our conditon
    app.use('/users', usersRouter);

    app.listen(port, () => console.log(`The Server is running on port ${port}`));

    // safely closinfg the db connection on app termination
    process.on('SIGINT', async () => {
      await closeDB();
      process.exit(0);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

startServer();
