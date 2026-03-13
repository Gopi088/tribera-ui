import express from "express"
import cors from "cors"
import resumeRoutes from "./routes/resumeRoutes.js"

const app = express()

/* -----------------------------
   MIDDLEWARE
----------------------------- */

app.use(cors())
app.use(express.json())

/* -----------------------------
   REQUEST LOGGER
----------------------------- */

app.use((req,res,next)=>{
  console.log(`Incoming request: ${req.method} ${req.url}`)
  next()
})

/* -----------------------------
   TEST ROUTE
----------------------------- */

app.get("/test",(req,res)=>{
  console.log("Test route hit")
  res.send("Backend working")
})

/* -----------------------------
   RESUME PARSER ROUTE
----------------------------- */

app.use("/api/resume", resumeRoutes)

/* -----------------------------
   SERVER START
----------------------------- */

const PORT = 5050

app.listen(PORT,"0.0.0.0",()=>{
  console.log("Server running on port", PORT)
})