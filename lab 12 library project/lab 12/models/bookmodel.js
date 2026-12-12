const mongoose=require("mongoose")

const Bookschema=mongoose.Schema({
    Bname:String,
    BPrice:Number,
    BAuthor_name:String,
    BQuantity:Number
},{timestamps:true},
 { collection: 'book' })

module.exports=mongoose.model("Book",Bookschema)