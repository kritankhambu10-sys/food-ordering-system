const { types } = require('mime-types');
const mongoose = require('mongoose')

const category = new mongoose.Schema({
mainCategory:{
  type:String,
  require: true,
  unique: true,
},
optionImage:{
  type:String,
  require:true,

},
backgroundImage:{
  type:String,
  require:true,
},

subCategory:{
  type:[String],
  default:[]

}

})


const foodCat = mongoose.model('food category',category)
module.exports = foodCat;