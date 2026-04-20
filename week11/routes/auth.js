const router=require("express").Router();
const jwt = require("jsonwebtoken");
router.post("/login",(req,res)=>{
    const{username,password}=req.body;
    if(username!=="test" || password!=="1234")
        return res.status(400).json({msg:"Invalid credentials"});
    const token=jwt.sign({id:1,username},"secretkey",{expiresIn:"1hr"});
    res.json({token}); 
});module.exports = router; 
