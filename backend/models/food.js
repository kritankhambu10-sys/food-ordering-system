const { types } = require('mime-types');
const mongoose = require('mongoose');
const typeIs = require('type-is');

const foodSchema = new mongoose.Schema({
mainCategory:{
  type:String,
  required:true,
},
subCategory:{
  type:String,
required:true,
},
name:{
  type:String,
  required: true,

},
price:{
  type: Number,
  required:true,
},
description:{
  type: String,
  required: true,
},
ingredients:{
  type: String,
  required: true,
},
location:{
  type:String,
 
},
imageDetail:{
  type:String,

},

ratingsNumber:[{
type:Number,
min: 1, max: 5,

}],
ratings:{
type:Number,
min: 1, max: 5,

},

userReview:[{
user:{
type:mongoose.Schema.Types.ObjectId,
ref:'user'
},
review:{
  type:String,
  
}
}],

})

const Food = mongoose.model('food',foodSchema);
module.exports = Food;
