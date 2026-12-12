const express = require('express')
const jwt= require('jsonwebtoken');
const {getAllUsers,getUserById,insertUser,updateUser,deleteUser,checkLogin}= require("../services/users.service");
const {authmiddleware}= require("../middlewares/auth.middleware");
const userroute= express.Router();

userroute.use(authmiddleware);

//Get all users
userroute.get("/",async (req,res)=>{
    const data=await getAllUsers();
    res.send(data);
})


//Get user by id
userroute.get("/:id",async (req,res)=>{
    const data= await getUserById(req.params.id);
    res.send(data);
})

//login
userroute.post("/login",async (req,res)=>{
      const data= await checkLogin(req.body)
      res.send(data);
})

//insert the users
userroute.post("/",async (req,res)=>{
    const data=await insertUser(req.body);
    res.send(data);
})

//update users
userroute.put("/:id",async (req,res)=>{
    const data=await updateUser(req.params.id,req.body);
    res.send(data);
})

//update users
userroute.delete("/:id",async(req,res)=>{
    const data=await deleteUser(req.params.id);
    res.send(data);
})


module.exports= {userroute};