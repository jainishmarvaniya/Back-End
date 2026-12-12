const express=require('express')
const usermodel=require('../models/usermodel')
const bcrypt=require('bcrypt');
const router=express.Router();


router.get('/',async(req,res)=>{
    try{
        const users=await usermodel.find()
        res.json({message:'Users fetched',allUsers:users})
    }
    catch(err){
        res.json({err})
    }
})

router.get('/:id',async(req,res)=>{
    try{
        const user=await usermodel.findById(req.params.id)
        if(!user){
          return res.json({message:'User not found'})
        }
        res.json({message:'User fetched',USer:user})
    }
    catch(err){
        res.json({err})
    }
})

router.post('/',async(req,res)=>{
    try{
        const{Uname,Uemail,Upassword,Uphone}=req.body;
        const Hashpass=await bcrypt.hash(Upassword,10)
        const newUser=await usermodel.create(
            {Uname,Uemail,Upassword:Hashpass,Uphone}
        )
        res.json({message:'user Registred',newUsers:newUser})
    }
    catch(err){
        res.json({err})
    }
})

router.patch('/:id',async(req,res)=>{
    try{
        const user=await usermodel.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true})
        if(!user){
           return res.status(404).json({message:'user not found'})
        }
        res.json({message:'user updated',UpdateUser:user})
    }
    catch(err){
        res.json({err})
    }
})

router.delete('/:id',async(req,res)=>{
    try{
        const user=await usermodel.findByIdAndDelete(req.params.id)
        if(!user){
          return res.status(404).json({message:'user not found'})
        }
        res.json({message:'User deleted',DeleteUser:user})
    }
    catch(err){
        res.json({err})
    }
})
 
module.exports=router
