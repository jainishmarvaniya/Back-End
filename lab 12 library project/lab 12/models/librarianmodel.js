const mongoose=require("mongoose")

const Librarianschema=mongoose.Schema({
    Lname:String,
    Lemail:{
        type:String,
        required:true,
        unique:true
    },
    Lpassword:String,
    Lphone:Number
},{timestamps:true},
    { collection: 'librarian' })

module.exports=mongoose.model("Librarian",Librarianschema)