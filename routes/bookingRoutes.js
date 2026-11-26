const express = require('express');
const bookingController = require('../controllers/bookingController');

const router = express.Router();
router.get('/', bookingController.list);
router.post('/', bookingController.create);
router.patch('/:id/cancel', bookingController.cancel);

module.exports = router;
