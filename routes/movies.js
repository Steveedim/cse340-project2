const express = require('express');
const router = express.Router();

const moviesController = require('../controllers/movies');

/**
 * @swagger
 * /movies:
 *   get:
 *     summary: Get all movies
 *     responses:
 *       200:
 *         description: A list of movies
 */
router.get('/', moviesController.getAll);

/**
 * @swagger
 * /movies/{id}:
 *   get:
 *     summary: Get a single movie by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A single movie
 *       404:
 *         description: Movie not found
 */
router.get('/:id', moviesController.getSingle);

/**
 * @swagger
 * /movies:
 *   post:
 *     summary: Create a new movie
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               director:
 *                 type: string
 *               releaseYear:
 *                 type: number
 *               genre:
 *                 type: string
 *               rating:
 *                 type: number
 *     responses:
 *       201:
 *         description: Movie created
 */
router.post('/', moviesController.createMovie);

/**
 * @swagger
 * /movies/{id}:
 *   delete:
 *     summary: Delete a movie by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Movie deleted
 *       404:
 *         description: Movie not found
 */
router.delete('/:id', moviesController.deleteMovie);

module.exports = router;