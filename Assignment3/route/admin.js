const express = require('express');
const router = express.Router();

const product = [];

router.get('/', (req, res) => {
    res.render('form');
});

router.post('/', (req, res) => {
    product.push({
        name: req.body.username,
        password: req.body.password
    });

    console.log(product);

    res.redirect('/user');
});

module.exports = { router, product };
