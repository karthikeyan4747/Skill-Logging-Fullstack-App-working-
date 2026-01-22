const express = require("express");
const cors = require("cors")

const app = express();
app.use(cors());
app.use(express.json())

app.use("/skills",require("./routes/skills"));
app.use("/logs",require("./routes/logs"));


app.listen(5000 , ()=>{
    console.log("server running at http://localhost:5000")
})