//Demonstrate the use of static middleware in Express.
//static middelware:-static middleware serves static files such as HTML, CSS, JS, images, etc.without needing to define routes for each file.

const express= require('express');
const app= express();

app.use(express.static(__dirname)); // Serve static files from the current directory
// app.use(express.static('public'));  //serve static files in current directory in public folder

app.get("/",(req,res)=>{
    res.send('home page and write the demo.txt in the url to see the static file');
})

app.listen(3000,()=>{
    console.log('server running a 3000');
})