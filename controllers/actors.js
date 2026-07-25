const { ObjectId } = require('mongodb');
const { getDb } = require('../database/connect');

const getAll = async (req, res) => {
  try {
    const db = getDb();
    const actors = await db.collection('actors').find().toArray();
    res.status(200).json(actors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getSingle = async (req, res) => {
  try {
    const db = getDb();
    const actorId = new ObjectId(req.params.id);
    const actor = await db.collection('actors').findOne({ _id: actorId });

    if (!actor) {
      return res.status(404).json({ error: 'Actor not found' });
    }
    res.status(200).json(actor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createActor = async (req, res) => {
  try {
    const actor = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      birthYear: req.body.birthYear,
      nationality: req.body.nationality,
      knownFor: req.body.knownFor
    };

    const db = getDb();
    const response = await db.collection('actors').insertOne(actor);

    if (response.acknowledged) {
      res.status(201).json({ id: response.insertedId, ...actor });
    } else {
      res.status(500).json({ error: 'Failed to create actor' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateActor = async (req, res) => {
  try {
    const actorId = new ObjectId(req.params.id);
    const actor = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      birthYear: req.body.birthYear,
      nationality: req.body.nationality,
      knownFor: req.body.knownFor
    };

    const db = getDb();
    const response = await db.collection('actors').replaceOne({ _id: actorId }, actor);

    if (response.matchedCount === 0) {
      return res.status(404).json({ error: 'Actor not found' });
    }
    res.status(200).json({ message: 'Actor updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteActor = async (req, res) => {
  try {
    const db = getDb();
    const actorId = new ObjectId(req.params.id);
    const response = await db.collection('actors').deleteOne({ _id: actorId });

    if (response.deletedCount === 0) {
      return res.status(404).json({ error: 'Actor not found' });
    }
    res.status(200).json({ message: 'Actor deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAll,
  getSingle,
  createActor,
  updateActor,
  deleteActor
};