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
//export the router
module.exports=router;