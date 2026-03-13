const express=require('express')
const cors=require('cors')
const connectDB = require('./config/db')
require('dotenv').config()

const app=express()
app.use(cors())
app.use(express.json())


//routes

const userRouter=require('./routes/userRoutes')
const paySlipRouter=require('./routes/paySlipRouter')

app.use("/",userRouter)
app.use("/",paySlipRouter)

connectDB().then(()=>{
    console.log("mongo connection is successfull")
    app.listen(5000,()=>{
        console.log("server is running on port 5000")
    })
}).catch((err)=>{
    console.log("something went wrong while connecting to mongo db ",err.message)
})