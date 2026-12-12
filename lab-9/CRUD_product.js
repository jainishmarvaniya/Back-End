//  Create a Database using MongoDBCompass for product. 

//  Create a Database using MongoDBCompass for faculty.
const express= require('express')
const mongoose= require('mongoose')
const port= 3000
const app= express()

const db_url= 'mongodb://localhost:27017/product'

//middleware
app.use(express.json())

//mongoose setup
mongoose.connect(db_url)
     .then(()=>{ console.log('Product Mongodb connected..')})
     .catch(err=> console.error("Connection Error",error))

//product schema and model
const productschema = new mongoose.Schema({
     pname:String,
     price:Number,
     description:String,
     ptype:String,
});

const Product = mongoose.model('Product', productschema);

//crud routes(Restful api)

//1) c:create(post/api/product)
app.post('/api/product', async (req,res)=>{
      try{
            const newproduct= new Product(req.body)
            const saveproduct= await newproduct.save()
            res.status(201).send(saveproduct)
      }
      catch(err){
            res.status(400).send({err:err.message})
      }
})

//2) r:read all(get/api/product)
app.get('/api/product', async (req,res)=>{
      try{
          const products= await Product.find()
          res.json(products)
      }
      catch(err){
            res.status(500).send({err:err.message})
      }
})

//3) r:read by id(get/api/product/:id)
app.get('/api/product/:id', async (req,res)=>{
       try{
             const product= await Product.findById(req.params.id)

             if(!product){
                    return res.status(404).send({err:"Product not found"})  
             }
             res.json(product)
         }
        catch(err){
            res.status(500).send({err:err.message})
        }
})

//4) u:update by id(put/api/product/:id)
app.put('/api/product/:id', async (req,res)=>{
      try{
            const updatedProduct= await Product.findByIdAndUpdate(
                  req.params.id,
                  req.body,
                  {new:true}
            )
            if(!updatedProduct){
                  return res.status(404).send({err:"Product not found"})
            }
            res.json(updatedProduct)
      }
      catch(err){
            res.status(400).send({err:err.message})
      }
})

//5) d:dlete by id(delete/api/product/:id)
app.delete('/api/product/:id', async (req,res)=>{
      try{
            const deletedProduct= await Product.findByIdAndDelete(req.params.id)
            if(!deletedProduct){
                  res.status(404).send({err:"Product not found"})
            }
            res.json({message:"Product deleted successfully"})
      }
      catch(err){
            res.status(500).send({err:err.message})
      }
})

app.listen(port,()=>{
        console.log(`Product server running on port ${port}`)
})