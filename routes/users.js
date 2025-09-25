const express = require('express');
// we need objectid to pass the id to the users/ route to get the user by id with our condition
const { ObjectId } = require('mongodb');
// we use express router to handle the routes
const router = express.Router();
const { getDB } = require('../db');

// async await used because it returns a promise which helps in waiting for the db operations to complete before sending the response
router.get('/:id', async (req, res) => {
  const { id } = req.params;
//   take teh id in teh params and check for teh format
  if (!ObjectId.isValid(id))
    return res.status(400).json({ error: 'Invalid user ID format' });

  try {
    const db = getDB();
    // mention out table name here and find the record along with the condition age
    const usersCollection = db.collection('users');
    const user = await usersCollection.findOne({
      _id: new ObjectId(id),
      age: { $gt: 21 },
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
