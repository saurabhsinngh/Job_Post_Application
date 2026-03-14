const express = require('express');
const router = express.Router();
const { jobApplicationController } = require('../controllers');

router.post('/create', jobApplicationController.create);
router.put('/:id', jobApplicationController.update);
router.get('/list', jobApplicationController.list);
router.get('/:id', jobApplicationController.getById);
router.delete('/:id', jobApplicationController.delete);

module.exports = router;