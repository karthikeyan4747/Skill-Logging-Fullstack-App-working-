const express = require("express");
const router = express.Router()
const db = require("../db");

const app = express()
app.use(express.json())

router.get("/",(req,res)=>{
    db.query("select * from skills",(err,data)=>{
        if (err) return res.status(500).send(err)
        res.json(data)
    })
})

router.post("/",(req,res)=>{
    const { skill_name } = req.body;

    db.query("insert into skills(skill_name) values(?)",[skill_name],()=>
    res.json({success:true})
    )

})

module.exports = router;