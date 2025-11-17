const express = require("express");
const app = express();

app.use("/test", (req, res)=>{
    res.send("welcome to my app");
});

app.use("/hello", (req,res)=>{
    res.send("hello from the server 123456");
})

app.listen(7777, ()=>{
    console.log("Server started successfully on port 3000");
})
