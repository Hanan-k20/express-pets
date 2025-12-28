//require express
const express=require('express')
//require the moudle
const Pet = require('../models/pet.js');
//inilialize the router
const router=express.Router();



//POST/Pets/
router.post('/',async (req,res)=>{
    res.json(req.body)

})
//export the router
module.exports=router;