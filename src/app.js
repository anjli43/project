const express = require ("express");
const cors = require("cors");
const postsRoutes = require("./routes/postsRoutes");

const app  = express();
app.use(express.json());
app.use(cors());

app.get("/",(req,res) =>{
    res.send("hi from the server");
});

app.use("/posts",postsRoutes);

module.exports=app;

