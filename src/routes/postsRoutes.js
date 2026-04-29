const express = require("express");
const sendPosts= require("../controllers/postsController.js");
const router = express.Router();

router.get("/",sendPosts);
    
router.post("/",(req,res)=>{
    req.send("haan kardiya blog post tera!");
});

module.exports=router;