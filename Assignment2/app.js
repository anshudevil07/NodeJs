const express = require('express');
const app= express();
const path = require('path');

app.use(express.static(path.join(__dirname,'public')));  // Serving static files(css,images etc)

app.use('/user', (req, res, next) => {
     res.sendFile(path.join(__dirname,'./','views','index.html'));
})

app.use('/', (req, res, next) => {
     res.sendFile(path.join(__dirname,'./','views','user.html'));
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});