import express from "express"
import dotenv from "dotenv"
// import router from "./router.js"
import { db } from "./db.js"
import { cars } from "./schema.js"
dotenv.config()

const PORT = process.env.PORT ?? 3000
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))



// Middleware
// app.use((req, res, next) => {
//     let timestamp = new Date().toISOString()
//     console.log(`${timestamp}, ${req.method},${req.url}`)
//     next()
// })

// GET car by id
app.get("/car/:id", (req, res) => {
    const { id } = req.params
    if (!id) return res.status(400).json({ message: "ID required" })

    const car = cars.find((c) => c.id === Number(id))

    if (!car) {
        return res.status(400).json("car id not found")
    }

    res.json(car)
})

app.get("/getcars",async (req,res)=>{
    const allcars=await db.select().from(cars);
    res.json(allcars)
})
// add car
app.post("/caradd", async (req, res) => {
    const { make, model, year, price } = req.body

    if (!make || !model || !year || !price) {
        return res.status(400).json({ message: "All fields required" })
    }

    
    const[newCar]=await db.insert(cars).values({make, model, year , price }).returning();

    // cars.push(newCar)

    return res.status(200).json(newCar)
})

// app.use("/api/v1", router)

app.listen(PORT, () => {
    console.log("Server on hai")
})