const mongoose=require("mongoose")
const carsSchema=new mongoose.Schema({
    model:{
        type: String,
        required: true,
        unique: true,
    },
    modelYear:{
        type: Date,
        required: true,
    },
    color:{
        type:String,
        enum:['black', 'white','grey','blue','red'],
        default:"black",
        required: true,
    },
    price:{
        type:Number,
        required: true,
    },
    capacity:{
        type:Number,
        required: true,
    },
    topSpeed:{
        type:Number,
        required: true,
    },
    chargingTime:{
        type:Number,
        required: true,
    },
    img:{
        type:String,
        required:true
    }
},{timestamps:true})
module.exports=mongoose.model("Cars",carsSchema)