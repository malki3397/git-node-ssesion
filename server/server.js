require ("dotenv").config()
const express=require("express")
const cors=require("cors")
const corsOption=require("./config/corsOptions")
const connectDB=require("./config/dbConn")
const { default: mongoose } = require("mongoose")
const PORT=process.env.PORT||1500
const app=express()
connectDB()

app.use(cors(corsOption))
app.use(express.json())

app.use("/api/auth",require("./routes/authRoutes"))
app.use("/api/cars",require("./routes/carsRoutes"))
app.use("/api/cart",require("./routes/cartRoutes"))

mongoose.connection.once('open',()=>{
    console.log('Connected to MongoDB')
    app.listen(PORT,()=>
    console.log(`server runing on port ${PORT}`))
 })
    mongoose.connection.on('error', err => {
    console.log(err)
 
})

