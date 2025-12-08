const fs= import('fs');;
let http= require('http');
let server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.write(`<html>
           <head>
               <title>My App</title>
           </head>
           <body>
             <h1>Hii welcome to my Assignment 1</h1> 
             
             <form action='/create-user' method='POST'>
             <input type='text' name='username' value='username' />
                <button type='submit'>Submit</button>
             </form>



           </body>
            
            </html>`)
        return res.end();
    }
        
    if(req.url==='/users'){
        res.write(`<html>
            <head>  
                <title>Users</title>
            </head>
            <body>
                <ul>
                    <li>User 1</li>
                    <li>User 2</li>
                    <li>User 3</li>
                </ul>
            </body>
            </html>`)
        return res.end();
    }
    if(req.url==='/create-user' && req.method==='POST'){
         const body = [];

        req.on('data', chunk => {
            body.push(chunk);
        });

        req.on('end', () => {
            const parsedBody = Buffer.concat(body).toString();
            const username = parsedBody.split('=')[1];

            console.log("Username:", username);

            res.write("User created: " + username);
            return res.end();
        });
    }
})
server.listen(3000,()=>{
   console.log("listening on port 3000");
})
