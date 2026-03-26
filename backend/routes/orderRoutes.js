const express = require('express');
const router = express.Router();
const { createOrder, getUserOrders } = require('../controllers/orderController');
const protect = require('../middlewares/auth');

router.post('/', protect, createOrder);
router.get('/user', protect, getUserOrders);

module.exports = router;
