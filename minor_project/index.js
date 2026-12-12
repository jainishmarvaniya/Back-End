const express = require('express');
const {userroute}= require('./routes/users.route.js');
const app= express();

app.use(express.json());
app.use("/users",userroute)

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})