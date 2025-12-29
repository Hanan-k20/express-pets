//require express
const express=require('express')
//require the moudle
const Pet = require('../models/pet.js');
//inilialize the router
const router=express.Router();



//POST/Pets/
router.post('/',async (req,res)=>{
    try {
        //use the module to inser the data into db
        const pet = await Pet.create(req.body)
        //respond with the new post data
        res.status(201).json({pet})
    } catch (error) {
        console.log(error)
        res.status(500).json({error:"failed to create pet"})
    }
})
//Get +/pets/
router.get('/',async(req,res)=>{
    try {
        const pets= await Pet.find({})
        res.status(200).json({pets})
    } catch (error) {
        console.log(error)
        res.status(500).json({error:"failed to get pet"}) 
    }

})
//Get +/pets/123
router.get('/:id', async(req,res)=>{
    try {
        //get the id of req params
        const{id}=req.params
        //use the model to find by id
        const pet = await Pet.findById(id)
        //if we dont get a pet respond with 404
        if (!pet) {
            res.status(404).json({error:"pet not found"})
        } else {
            res.status(200).json({pet})

        }
        //else
        //send 200 with pet
        
    } catch (error) {
        console.log(error)
        res.status(500).json({error:"failed to get pet"}) 
     
    }
})
//Del +/pets/123
router.delete('/:id',async(req,res)=>{
    try {
        //get the id from params
        //try to find and delete the pet using the id
        //if there is no pet send 404
        //else 
        //send back msg to say delete
      const{id}=req.params
      const pet = await Pet.findByIdAndDelete(id)
       if (!pet) {
            res.status(404).json({error:"pet not found"})
        } else {
            //use status 204 if dont 
            res.status(204).json({pet})
        }
        
    } catch (error) {
      console.log(error)
      res.status(500).json({error:"failed to delete pet"})    
    }
})
//PUT+/pets/123
router.put('/:id', async(req,res)=>{
    try {
       const{id}=req.params
      const pet = await Pet.findByIdAndUpdate(id,req.body,{new: true})
       if (!pet) {
            res.status(404).json({error:"pet not found"})
        } else { 
            res.status(200).json({pet})
        }
    } catch (error) {
      console.log(error)
      res.status(500).json({error:"failed to update pet"})   
    }
})

//export the router
module.exports=router;