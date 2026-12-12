const mongoose=require("mongoose")

const Userschema=mongoose.Schema({
    Uname:String,
    Uemail:{
        type:String,
        required:true,
        unique:true
    },
    Upassword:String,
    Uphone:Number
},{timestamps:true},
 { collection: 'user' })

module.exports=mongoose.model("User",Userschema)