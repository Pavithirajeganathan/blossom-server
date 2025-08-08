const express = require('express')
const PORT = 5020;

const app = express();
app.use(express.json())//parse json
app.get("/",(req,res)=>{
    res.send("hello world,pavi")

})

app.listen(PORT,()=>{
    console.log(`sucess,running in http://localhost:${PORT}`)
})
