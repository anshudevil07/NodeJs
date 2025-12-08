let http= require('http');
const routeHandler=require('./route');
let server=http.createServer(routeHandler);



server.listen(4000,()=>{
   console.log("listening on port 4000");
}) 