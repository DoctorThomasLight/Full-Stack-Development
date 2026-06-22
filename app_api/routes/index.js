

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    console.log('No Auth Header');
    return res.sendStatus(401);
  }

  const tokenParts = authHeader.split(' ');

  if (tokenParts.length !== 2) {
    console.log('Not enough tokens in Auth Header:', tokenParts.length);
    return res.sendStatus(401);
  }

  const token = tokenParts[1];

  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, user) => {
    if (err) {
      console.log('Token Validation Error!');
      return res.sendStatus(401);
    }

    req.user = user;
    next();
  });
};

router
  .route('/test')
  .get((req, res) => {
    res.status(200).json({ message: 'API router is working' });
  });

router
  .route('/register')
  .post(authController.register);

router
  .route('/login')
  .post(authController.login);

router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(authenticateJWT, tripsController.tripsAddTrip);

router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(authenticateJWT, tripsController.tripsUpdateOne)
  .delete(authenticateJWT, tripsController.tripsDeleteOne);

module.exports = router;