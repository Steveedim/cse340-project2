const express = require('express');
const router = express.Router();
const { body, param, validationResult } = require('express-validator');

const actorsController = require('../controllers/actors');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const actorValidationRules = [
  body('firstName').notEmpty().withMessage('First name is required').isString(),
  body('lastName').notEmpty().withMessage('Last name is required').isString(),
  body('birthYear')
    .notEmpty().withMessage('Birth year is required')
    .isInt({ min: 1880, max: new Date().getFullYear() })
    .withMessage('Birth year must be a valid year'),
  body('nationality').notEmpty().withMessage('Nationality is required').isString(),
  body('knownFor').notEmpty().withMessage('Known for is required').isString()
];

const idValidationRule = [
  param('id').isMongoId().withMessage('Invalid actor ID format')
];

/**
 * @swagger
 * /actors:
 *   get:
 *     summary: Get all actors
 *     responses:
 *       200:
 *         description: A list of actors
 *       500:
 *         description: Server error
 */
router.get('/', actorsController.getAll);

/**
 * @swagger
 * /actors/{id}:
 *   get:
 *     summary: Get a single actor by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A single actor
 *       400:
 *         description: Invalid ID format
 *       404:
 *         description: Actor not found
 *       500:
 *         description: Server error
 */
router.get('/:id', idValidationRule, handleValidationErrors, actorsController.getSingle);

/**
 * @swagger
 * /actors:
 *   post:
 *     summary: Create a new actor
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - birthYear
 *               - nationality
 *               - knownFor
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               birthYear:
 *                 type: number
 *               nationality:
 *                 type: string
 *               knownFor:
 *                 type: string
 *     responses:
 *       201:
 *         description: Actor created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', actorValidationRules, handleValidationErrors, actorsController.createActor);

/**
 * @swagger
 * /actors/{id}:
 *   put:
 *     summary: Update an actor by ID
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
 *               - firstName
 *               - lastName
 *               - birthYear
 *               - nationality
 *               - knownFor
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               birthYear:
 *                 type: number
 *               nationality:
 *                 type: string
 *               knownFor:
 *                 type: string
 *     responses:
 *       200:
 *         description: Actor updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Actor not found
 *       500:
 *         description: Server error
 */
router.put(
  '/:id',
  idValidationRule,
  actorValidationRules,
  handleValidationErrors,
  actorsController.updateActor
);

/**
 * @swagger
 * /actors/{id}:
 *   delete:
 *     summary: Delete an actor by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Actor deleted
 *       400:
 *         description: Invalid ID format
 *       404:
 *         description: Actor not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', idValidationRule, handleValidationErrors, actorsController.deleteActor);

module.exports = router;