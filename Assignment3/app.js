const express = require('express');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(express.urlencoded({ extended: false }));

// Routes
const admin = require('./route/admin');
const userRoutes = require('./route/user');

app.use('/', admin.router);
app.use('/user', userRoutes);

app.listen(3000, () => {
    console.log("listening on port 3000");
});
