const express = require('express');
const path = require('path');

const router = express.Router();
const rootdir = require('../util/path.js');

const products = [];

router.get('/add-product', (req, res, next) => {
  //  res.sendFile(path.join(rootdir, 'views', 'add-product.html'));
     res.render('add-product', {layout: false , pageTitle: 'Add Product' ,path:'/admin/add-product'});
});

router.post('/add-product', (req, res, next) => {
    products.push({ title: req.body.title });
    console.log("Product added:", req.body);
    res.redirect('/');
});

exports.products = products;
exports.routes = router;
