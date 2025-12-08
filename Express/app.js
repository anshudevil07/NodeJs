let http = require('http');
const express = require('express');
const app = express();
const path = require('path');
const rootdir = require('./util/path.js');

                                                    // Using Handlebars as the view engine
app.set('view engine','ejs')
app.set('views', 'views');                           // Using ejs as the view engine
    


app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

const adminData = require('./routes/admin');
const shopRoutes = require('./routes/shop');

app.use('/admin', adminData.routes);
app.use(shopRoutes);

app.use((req, res, next) => {
    res.status(404).render('404', { layout: false ,pageTitle:'Page Not Found' });
});

app.listen(4000, () => {
   console.log("listening on port 4000");
});
