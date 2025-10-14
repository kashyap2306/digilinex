const functions = require('firebase-functions');

// Simple HTTP function to verify functions deployment works
exports.helloWorld = functions.https.onRequest((req, res) => {
  res.status(200).send('Hello from Digilinex Functions!');
});