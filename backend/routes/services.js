const express = require('express');
const serviceController = require('../controllers/serviceController');
const authController = require('../controllers/authController');

const router = express.Router();

router.get('/', serviceController.getAllServices);
router.get('/:id', serviceController.getService);

router.use(authController.protect, authController.restrictTo('admin'));

router.post('/', serviceController.createService);
router.patch('/:id', serviceController.updateService);
router.delete('/:id', serviceController.deleteService);

module.exports = router;