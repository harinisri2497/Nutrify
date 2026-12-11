const mongoose = require('mongoose');
let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true, "Name is required"],
        minLength:[3,"Atleast 3 char needed in name"]
    },
    Age:{
        type:Number,
        required:[true,"Age should be atleast 16"],
        min:[18,"Age should be atleast 18"]
    },
    email:{
        type:String,
        unique:[true,"Email is already register"],
        required:[true,"Please pass email id "]
    },
    password:{
        type:String,
        required:[true,"Password id requried"],
        minLength:[8,"Min 8 char are required"]
    },
    height:{
        type:Number,
        required:[true,"heigth feild is mandatory"]
    },
    weight:{
        type:Number,
        required:[true,"Weight feild is mandatory"]
    },
    role:{
        type:String,
        required:[true,"Role is mandatory"],
        enum:["user","admin"]
    }
},{timestamps:true})


let userModel = mongoose.model("users", userSchema);


module.exports = userModel;