const mongoose = require('mongoose');
const TableBookingShema = new mongoose.Schema({

user:{
  type: mongoose.Schema.Types.ObjectId,
  ref:'user'
},
date:{
  type:String,
  require:true
},
time:{
  type:String,
  require:true
},
peoples:{
  type:String,
  require:true
}

})

module.exports = mongoose.model('Table booking',TableBookingShema)