const express = require('express');
const router = express.Router();
const jobApplicationRoutes = require('./jobApplication');
const jobEmailRoutes = require('./jobEmail');

router.use('/job/application', jobApplicationRoutes);
router.use('/job/email', jobEmailRoutes);

module.exports = router;
