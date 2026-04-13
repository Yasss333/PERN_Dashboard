import express from "express"
import dotenv from "dotenv"
import router from "./router.js"
dotenv.config()

const PORT=process.env.PORT ?? 3000
const app=express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
const gym=[
    {id:1,day:"Monday"},
    {id:2,day:"tUESDAY"},
    {id:3,day:"Wednesday"},
]
// app.get("/gym",(req, res)=>{
//     console.log("Method ",req.method);
//     console.log("URL",req.url);
//     console.log("Status",res.statusCode);
//     res.send("GYM")

// })
//Middleware
app.use((req,res,next)=>{
    let timestamp= new Date().toISOString()
    // let timestamp= new Date()
    console.log(`${timestamp}, ${req.method},${req.url}`)
    next()

})
// console.log(timestamp);


app.get("/car/:id",(req,res)=>{
    const {id}=req.params
    if(!id)return res.status(400).json({message:"ID reuried"})
    const gyms=gym.find((gym)=>gym.id===Number(id))
    if(!gyms){
        return res.status(400).json("gym id not found")

    }   
    
    res.json("Done",gyms)
    })

// JSON route
app.post("/json", (req, res) => {
    console.log("JSON:", req.body);
    res.send(req.body);
});

// Form route
app.post("/form", (req, res) => {
    console.log("FORM:", req.body);
    res.send(req.body);
});

app.post("/gymadd",(req,res)=>{
    const {id, day}=req.body;
    if(!id || !day){
        return res.status(400).json({message:"All fields required "})      
    }
    const newday={
        id:day.length+3,
        day:day
    }
    gym.push(newday)

    return res.status(200).json(newday)
})


app.use("/api/v1",router)

app.listen(PORT,()=>{
    console.log("Server on hai ");
    
})