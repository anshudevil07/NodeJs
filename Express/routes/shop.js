const express= require('express');
const path= require('path');


const router=express.Router();

const rootdir=require('../util/path.js');
const adminData=require('./admin');



router.get('/',(req,res,next)=>{
   const products= adminData.products;
    res.render('shop',{layout: false ,prods:products,pageTitle:'Shop',path:'/',hasproducts:products.length>0});
   
})

module.exports= router;