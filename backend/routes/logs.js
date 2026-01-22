const express = require("express")
const db = require("../db")
const router = express.Router()





router.get("/",(req,res)=>{
    db.query(`select logs.* , skills.skill_name as skill from logs join skills on logs.skill_id = skills.id order by created_at desc`,
    (err,data)=>{
        if(err) return res.status(500).send(err);
        res.json(data)
    })
})


router.post("/",(req,res)=>{
    const { skill_id , content } = req.body
    db.query("insert into logs(skill_id,content) values(?,?)",[skill_id,content],(err,result)=>{
       if(err) {
        console.log(err)
        return res.status(500).json({error:"DB error"})
       }

       res.status(201).json({
        success:true,
        result
       })
    })
})

module.exports = router;