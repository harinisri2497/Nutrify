const mongoose = require('mongoose');
let foodSchema = mongoose.Schema({
  name:{
    type:String,
     required:[true, "Name is required"],
    minLength:[3,"Atleast 3 char needed in name"]
},
category:{
        type:String,
        required:[true,"Category is requried"],
        enum:["Fruits","Indian Dishes","Grains"]
},
image:{
   type:String,
   required:[true,"image is required"]
},
servingSize:{
    type:Number,
    required:[true,"Serving size is required"],
    default:"100"
},
servingUnit:{
    type:String,
    required:[true,"Serving unit is required"],
    default:"g"
},
calories:{
    type:Number,
    required:[true,"Calories"]
},
protein:{
    type:Number,
    required:[true,"Prtoien is needed"]
},
carbs:{
    type:Number,
    required:[true,"Carbs is needed"]
},
fiber:{
    type:Number,
    required:[true,"fibre is needed"]
},
sugar:{
    type:Number,
    required:[true,"sugar is needed"]
},
saturatedFats:{
    type:Number,
    required:[true,"saturated fats is needed"]
},
cholestrol:{
    type:Number,
    required:[true,"cholestrol is needed"]
},
sodium:{
    type:Number,
    required:[true,"sodium is needed"]
},
potassium:{
    type:Number,
    required:[true,"potassium is needed"]
},
vitaminC:{
    type:Number,
    required:[true,"vitamin c is needed"]
},
calcium:{
    type:Number,
    required:[true,"Calcium is needed"]
},
iron:{
    type:Number,
    required:[true,"iron is needed"]
},
foodType: {
        type: String,
        required: true,
        enum: ["Vegetarian", "Non-Vegetarian"]
    }
});

let foodModel = mongoose.model("foods", foodSchema);

module.exports = foodModel;

