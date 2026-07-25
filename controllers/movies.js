const { ObjectId } = require('mongodb');
const { getDb } = require('../database/connect');

const getAll = async (req, res) => {
  try {
    const db = getDb();
    const movies = await db.collection('movies').find().toArray();
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getSingle = async (req, res) => {
  try {
    const db = getDb();
    const movieId = new ObjectId(req.params.id);
    const movie = await db.collection('movies').findOne({ _id: movieId });

    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.status(200).json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createMovie = async (req, res) => {
  try {
    const movie = {
      title: req.body.title,
      director: req.body.director,
      releaseYear: req.body.releaseYear,
      genre: req.body.genre,
      rating: req.body.rating
    };

    const db = getDb();
    const response = await db.collection('movies').insertOne(movie);

    if (response.acknowledged) {
      res.status(201).json({ id: response.insertedId, ...movie });
    } else {
      res.status(500).json({ error: 'Failed to create movie' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateMovie = async (req, res) => {
  try {
    const movieId = new ObjectId(req.params.id);
    const movie = {
      title: req.body.title,
      director: req.body.director,
      releaseYear: req.body.releaseYear,
      genre: req.body.genre,
      rating: req.body.rating
    };

    const db = getDb();
    const response = await db.collection('movies').replaceOne({ _id: movieId }, movie);

    if (response.matchedCount === 0) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.status(200).json({ message: 'Movie updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteMovie = async (req, res) => {
  try {
    const db = getDb();
    const movieId = new ObjectId(req.params.id);
    const response = await db.collection('movies').deleteOne({ _id: movieId });

    if (response.deletedCount === 0) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.status(200).json({ message: 'Movie deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAll,
  getSingle,
  createMovie,
  updateMovie,
  deleteMovie
};