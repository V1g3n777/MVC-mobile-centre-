const express = require('express');
const cartController = require('../controllers/cartController');

const router = express.Router();

router.get('/', cartController.index);
router.post('/add/:id', cartController.add);
router.post('/remove/:id', cartController.remove);
router.post('/update/:id', cartController.update);

module.exports = router;
