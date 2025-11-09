import express from "express"
import cors from "cors"
import dotenv from 'dotenv';

dotenv.config();
const app=express();

app.use(cors(
    {
        origin:[
            "http://localhost:5173",
            "http://localhost:5174",
        ]
    }
));


const port=process.env.PORT || 3000;

app.listen(port,()=>{
    console.log(`app is listening on port ${port}`)
})

app.get("/",(req,res)=>{
    res.json("hello you are on the index page")
})

app.get("/api",(req,res)=>{
    res.json("hello you just hit the api route")
})

