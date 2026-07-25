const express = require('express');
const router = express.Router();
const { body, param, validationResult } = require('express-validator');

const moviesController = require('../controllers/movies');

// Reusable validation error handler
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Reusable validation rules
const movieValidationRules = [
  body('title').notEmpty().withMessage('Title is required').isString(),
  body('director').notEmpty().withMessage('Director is required').isString(),
  body('releaseYear')
    .notEmpty().withMessage('Release year is required')
    .isInt({ min: 1888, max: new Date().getFullYear() + 1 })
    .withMessage('Release year must be a valid year'),
  body('genre').notEmpty().withMessage('Genre is required').isString(),
  body('rating')
    .notEmpty().withMessage('Rating is required')
    .isFloat({ min: 0, max: 10 })
    .withMessage('Rating must be a number between 0 and 10')
];

const idValidationRule = [
  param('id').isMongoId().withMessage('Invalid movie ID format')
];

/**
 * @swagger
 * /movies:
 *   get:
 *     summary: Get all movies
 *     responses:
 *       200:
 *         description: A list of movies
 *       500:
 *         description: Server error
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
 *       400:
 *         description: Invalid ID format
 *       404:
 *         description: Movie not found
 *       500:
 *         description: Server error
 */
router.get('/:id', idValidationRule, handleValidationErrors, moviesController.getSingle);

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
 *             required:
 *               - title
 *               - director
 *               - releaseYear
 *               - genre
 *               - rating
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
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', movieValidationRules, handleValidationErrors, moviesController.createMovie);

/**
 * @swagger
 * /movies/{id}:
 *   put:
 *     summary: Update a movie by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - director
 *               - releaseYear
 *               - genre
 *               - rating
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
 *       200:
 *         description: Movie updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Movie not found
 *       500:
 *         description: Server error
 */
router.put(
  '/:id',
  idValidationRule,
  movieValidationRules,
  handleValidationErrors,
  moviesController.updateMovie
);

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
 *       400:
 *         description: Invalid ID format
 *       404:
 *         description: Movie not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', idValidationRule, handleValidationErrors, moviesController.deleteMovie);

module.exports = router;