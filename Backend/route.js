const fs = require('fs');

let routeHandler=(req,res)=>{
res.write(`<html>
    <head>
        <title>My App</title>
    </head>
    <h1>
        hiii what are you all doing
    </h1>
    </html>`)

    if(req.url==='/form'){
        res.write(`<form action='/submit' method='POST'>
            <input type='text' name='username'/>
            <button type='submit'>Submit</button>
        </form>`)
       
       return res.end();
    } 
    if(req.url==='/submit' ){
         fs.writeFile('first.txt',"form submitted",(err)=>{
            if(err) console.log(err);
             console.log("file created");
        })
    res.write("form submitted successfully");
}    return res.end();
}
module.exports=routeHandler;