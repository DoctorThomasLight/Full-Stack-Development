const mongoose = require('mongoose');
const Trip = require('./travlr');
const trips = require('../../data/trips.json');

const host = process.env.DB_HOST || '127.0.0.1';
const dbURI = `mongodb://${host}/travlr`;

mongoose.connect(dbURI);

mongoose.connection.on('connected', async () => {
  console.log(`Mongoose connected to ${dbURI}`);

  try {
    await Trip.deleteMany({});
    console.log('Existing trips removed');

    await Trip.insertMany(trips);
    console.log('Trips inserted successfully');
  } catch (err) {
    console.log('Seed error:', err);
  } finally {
    mongoose.connection.close();
  }
});

mongoose.connection.on('error', err => {
  console.log('Mongoose connection error:', err);
});