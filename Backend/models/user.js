const first = require('ee-first')
const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
firstname:{
  type:String,
  required: true,
},
lastname:{
  type:String,
  required: true,
},
email:{
  type:String,
  required: true,
  unique: true,
},
phone:{
  type:String,
  required:true,
},
profile:{
  type:String,
  required:true,
},
password:{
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
required:true,
}
}
],
notification:[{
  msg:{
    type:String,
  },
  dateTime:{
    type:String
  },
  ratingItems:[{
type:mongoose.Schema.Types.ObjectId,
ref:'food'
  }],
  read:{
    type: Boolean,
    
  }

}]

})

const User = mongoose.model('user',userSchema);
module.exports = User