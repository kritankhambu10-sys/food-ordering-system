const mongoose = require('mongoose')

const orderShema = new mongoose.Schema({

userId:{
  type: mongoose.Schema.Types.ObjectId,
  ref:'user'
},


payment:{
type:String,
required:true
},
orderStatus:{
type:String,
required:true
}
,
uuid:{
 type: String,
 require:true,

}
,

fullName:{
type:String,
required:true
},

email:{
type:String,
required:true
},

phone:{
type:String,
required:true
},

address:{
type:String,
required:true
},

orders:[{
food:{
type: mongoose.Schema.Types.ObjectId,
ref:'food'
},
quantity:{
type:String,
},
id:{
  type: mongoose.Schema.Types.ObjectId,
}
}
],



})


const userOrder = mongoose.model('order',orderShema);
module.exports = userOrder;