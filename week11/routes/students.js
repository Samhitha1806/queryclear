const router=require("express").Router();
const auth=require("../middleware/authMiddleware");
let students=[],nextId=1;
router.post("/",auth,(req,res)=>{
    const s = {id:nextId++,...req.body};
    students.push(s);
    res.json(s);
});
router.get("/",auth,(req,res)=>
    res.json(students));
router.get("/:id",auth,(req,res)=>{
    const s=students.find(x=>x.id==req.params.id);
    s?res.json(s):res.status(404).json({msg:"not found"});
});
router.put("/:id",auth,(req,res)=>{const s=students.find(x=>x.id==req.params.id);
    if(!s) return res.status(404).json({msg:"not found"});
    Object.assign(s,req.body);
    res.json(s);
});
router.delete("/:id",auth,(req,res)=>{
    students=students.filter(x=>x.id!=req.params.id);
    res.json({msg:"deleted"});
});
module.exports=router;