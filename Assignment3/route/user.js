const express = require('express');
const router = express.Router();

const admin = require('./admin'); // to access product array

router.get('/', (req, res) => {
    res.render('user', { products: admin.product });
});

module.exports = router;
