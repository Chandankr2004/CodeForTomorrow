const express=require("express");
const auth=require("../middleware/auth");

const router=express.Router();
router.get("/",auth,(req,res)=>{
  res.json({
    plan:"premium",
    expires:"2026-01-01"

  });
  });
  module.exports=router;