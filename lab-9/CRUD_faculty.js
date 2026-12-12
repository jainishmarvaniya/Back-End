//  Create a Database using MongoDBCompass for faculty. 

//  Create a Database using MongoDBCompass for faculty.
const express= require('express')
const mongoose= require('mongoose')
const port= 3000
const app= express()

const db_url= 'mongodb://localhost:27017/faculty'

//middleware
app.use(express.json())

//mongoose setup
mongoose.connect(db_url)
     .then(()=>{ console.log('Faculty Mongodb connected..')})
     .catch(err=> console.error("Connection Error",error))

//faculty schema and model
const facultyschema = new mongoose.Schema({
     name:String,
     department:String,
     hiredate:{type:Date, default:Date.now}
});

const Faculty = mongoose.model('Faculty', facultyschema);

//crud routes(Restful api)

//1) c:create(post/api/faculty)
app.post('/api/faculty', async (req,res)=>{
      try{
            const newfaculty= new Faculty(req.body)
            const savefaculty= await newfaculty.save()
            res.status(201).send(savefaculty)
      }
      catch(err){
            res.status(400).send({err:err.message})
      }
})

//2) r:read all(get/api/faculty)
app.get('/api/faculty', async (req,res)=>{
      try{
          const facultys= await Faculty.find()
          res.json(facultys)
      }
      catch(err){
            res.status(500).send({err:err.message})
      }
})

//2.1) r: read with search and pagination (get/api/faculty/search?n=&page=&limit=5)
app.get("/api/faculty/search",async (req,res)=>{
   try{
    const {n,page=1,limit=5}= req.query;
    let filter={};
    if(n){
      filter.name={$regex:n,$options:"i"};
   }
   const skip=(page-1)*limit;
    
   const data=await Faculty.find(filter)
        .skip(skip)
        .limit(parseInt(limit));

   const total= await Faculty.countDocuments(filter)
   
   res.json({
        totalRecords:total,
        page:Number(page),
        limit:Number(limit),
        data
   })
}
catch(error){
     res.status(500).json({error:error.message})
  }
})

//3) r:read by id(get/api/faculty/:id)
app.get('/api/faculty/:id', async (req,res)=>{
       try{
             const faculty= await Faculty.findById(req.params.id)

             if(!faculty){
                    return res.status(404).send({err:"Faculty not found"})  
             }
             res.json(faculty)
         }
        catch(err){
            res.status(500).send({err:err.message})
        }
})

//4) u:update by id(put/api/faculty/:id)
app.put('/api/faculty/:id', async (req,res)=>{
      try{
            const updatedFaculty= await Faculty.findByIdAndUpdate(
                  req.params.id,
                  req.body,
                  {new:true}
            )
            if(!updatedFaculty){
                  return res.status(404).send({err:"Faculty not found"})
            }
            res.json(updatedFaculty)
      }
      catch(err){
            res.status(400).send({err:err.message})
      }
})

//5) d:dlete by id(delete/api/faculty/:id)
app.delete('/api/faculty/:id', async (req,res)=>{
      try{
            const deletedFaculty= await Faculty.findByIdAndDelete(req.params.id)
            if(!deletedFaculty){
                  res.status(404).send({err:"Faculty not found"})
            }
            res.json({message:"Faculty deleted successfully"})
      }
      catch(err){
            res.status(500).send({err:err.message})
      }
})

app.listen(port,()=>{
        console.log(`Faculty server running on port ${port}`)
})