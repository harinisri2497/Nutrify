const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
// const userModel = require('../backend/Schema/userSchema')
// const foodModel = require('../backend/Schema/foodSchema')
// const trackModel = require('../backend/Schema/trackSchema')
const userModel = require('./Schema/userSchema')
const foodModel = require('./Schema/foodSchema')
const trackModel = require('./Schema/trackSchema')
require('dotenv').config();
const helmet = require('helmet')
const limiter = require('express-rate-limit')
const cors = require('cors')

//creating a server

const app = express();
app.use(express.json())
app.use(helmet())
app.use(cors())

const rateLimit = limiter.rateLimit({
    windowMs:5*60*1000,
    limit:5,
    message:"please try after 5 min"
})
app.use("/login",rateLimit)
app.use("/register",rateLimit)
//MIDDLEWARE
function middleware(req,res,next){
    let auth = req.headers.authorization
  if(!auth){
    res.status(401).send({"message":"unauthorized user"})
  }
  else{
    let token = auth.split(" ")[1];
  if(!token){
    res.status(401).send({"message":"unauthorized user"})
  }
  else{
    jwt.verify(token,process.env.secret_Key,(err,sucess)=>{
        if(sucess){
            req.user = sucess;
            console.log(sucess)
            next()
        }
        else{
           res.status(401).send({"message":"invalid token"})
        }
    })
  }
  }

}

//Auth Middleware
function AuthMiddleware(req,res,next){
    if(req.user.role != "admin"){
        res.status(401).send({"message":"Only admins are allowed"})
    }
    else{
        next()
    }
}


// register endpoint
    app.post('/register',async(req,res)=>{
    let userCred = req.body;
    try{
        bcrypt.hash(userCred.password,10,async(err,hpass)=>{
        if(hpass){
            userCred.password = hpass;
        let data = await userModel.create(userCred)
        res.send({"message" : "your info regisstered"})
        }

        })
    //let data = await userModel.create(userCred)
    //res.send({"message" : "User Created Succesfully"})
    }
    catch(err){
        console.log(err)
    }

})

//Login Endpoint
app.post("/login",async(req,res)=>{
   let userCred = req.body;
   try{
let data= await userModel.findOne({email:userCred.email})
   if(!data){
    res.send({"message":"User not found"})
   }
   else{
    bcrypt.compare(userCred.password,data.password,(err,sucess)=>{
    if(sucess){
       jwt.sign({_id:data._id,role:data.role,email:data.email},process.env.secret_Key,(err,token)=>{
        if(token){
            res.send({"message":"user login sucess","Token":token})
    }
    else{
        res.send({"message":"token is not generated"})
    }
})
    }
    else{
        res.send({"Message":"Incorrect password"})
    }

    })
   }
}
catch(err){
 console.log(err)
}
})

//Foods Endpoint
app.get('/foods',middleware,async(req,res)=>{
    // res.send("Loading all food")
    try{
        let data = await foodModel.find()
        res.send(data)
    }
    catch(err){
        console.log(err)

    }
})

//Seraching a specific food item
app.get("/foods/:name",middleware,async (req,res)=>{
    let userFood = req.params.name
    try{
        let data =  await foodModel.find({name:{$regex:userFood,$options:'i'}})
        if(!data){
        res.status(404).send({"Message":"food items not found"})
        }
        else{
            res.status(200).send(data)
        }
    }
    catch(err){
        res.status(500).send({"message":"Server is failed"})
        console.log(err)
    }
})

// User Adding food data into track

app.post("/add", middleware, async(req,res)=>{
    let { foodId, quantity } = req.body;

    try {
        let data = await trackModel.create({
            userId: req.user._id,
            foodId: foodId,
            quantity: quantity
        });

        res.status(201).send({
            message: "Food item added to your track successfully",
            data: data
        });
    }
    catch(err) {
        res.status(500).send({
            message: "Server failed"
        });
        console.log(err);
    }
})

//Tracking food items i have eaten
app.get("/mytrack/:id",middleware,async(req,res)=>{
    let userId = req.params.id;
    try{
        let data = await trackModel.findOne({userId:userId})
        res.status(200).send(data)
    }
    catch(err){
        res.status(500).send({"message":"Server is failed"})
        console.log(err)
    }
})

// Tracking My Food Based on User ID and Date

app.get("/mytrack/:id/:date",middleware,async (req, res) => {

    let Id = req.params.id;
    let date =  new Date(req.params.date);
    let stringDate = date.getDate()+"/"+(date.getMonth()+1)+"/"+date.getFullYear()
   
    
    try {

        let data = await trackModel.find({
            userId: Id,
            date: stringDate
        }).populate('userId').populate('foodId')

        res.status(200).send(data);

    }
    catch (err) {
        res.status(500).send({ "message": "Server failed to load" });
        console.log(err);
    }

});

//users endpoint
app.get("/uses",middleware,AuthMiddleware,async(req,res)=>{
  try{
    let data= await userModel.find()
    res.status(200).send(data)
  }
  catch (err) {
        res.status(500).send({ "message": "Server failed to load" });
        console.log(err);
    }

})
// adding a new dish(only by the admin)
app.post("/addnew",middleware,AuthMiddleware,async(req,res)=>{
    let userData = req.body;
    try
    {
       let data = await foodModel.create(userData);
       res.status(200).send({"message":"New Food item is added"})
    }
    catch(err){
            res.status(500).send({"messagew":"Server is failed"})
            console.log(err)
    }
})


//Creating a database(Mangodb connection)
mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("Connected to  atlas database"))
.catch((err)=> console.log(err))



// Get logged-in user's profile
app.get('/profile', middleware, async (req, res) => {

    try {
        let data = await userModel.findById(req.user._id)
            .select("-password");

        if (!data) {
            return res.status(404).send({
                message: "User not found"
            });
        }

        res.status(200).send(data);

    }
    catch (err) {
        console.log(err);

        res.status(500).send({
            message: "Server failed"
        });
    }

});

 // Assigning a port number
const PORT = process.env.PORT || process.env.port || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});