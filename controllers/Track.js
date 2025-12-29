//require express
const express=require('express')
//require the moudle
const Track = require('../models/track.js');
//inilialize the router
const router=express.Router();



router.post('/',async (req,res)=>{
    try {
        const track = await Track.create(req.body)
        res.status(201).json({track})
    } catch (error) {
        console.log(error)
        res.status(500).json({error:"failed to create track"})
    }
})
router.get('/',async(req,res)=>{
    try {
        const tracks= await Track.find({})
        res.status(200).json({tracks})
    } catch (error) {
        console.log(error)
        res.status(500).json({error:"failed to get track"}) 
    }

})
router.get('/:id', async(req,res)=>{
    try {
        const{id}=req.params
        const track = await Track.findById(id)
        if (!track) {
            res.status(404).json({error:"track not found"})
        } else {
            res.status(200).json({track})

        }
        
    } catch (error) {
        console.log(error)
        res.status(500).json({error:"failed to get tracks"}) 
     
    }
})
router.delete('/:id',async(req,res)=>{
    try {
      const{id}=req.params
      const track = await Track.findByIdAndDelete(id)
       if (!track) {
            res.status(404).json({error:"track not found"})
        } else {
            res.status(200).json({track})
        }
        
    } catch (error) {
      console.log(error)
      res.status(500).json({error:"failed to delete track"})    
    }
})
router.put('/:id', async(req,res)=>{
    try {
       const{id}=req.params
      const track = await Track.findByIdAndUpdate(id,req.body,{new: true})
       if (!track) {
            res.status(404).json({error:"track not found"})
        } else { 
            res.status(200).json({track})
        }
    } catch (error) {
      console.log(error)
      res.status(500).json({error:"failed to update track"})   
    }
})

module.exports=router;