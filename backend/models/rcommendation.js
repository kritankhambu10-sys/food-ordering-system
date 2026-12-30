const mongoose = require('mongoose')
const RecommendationShema = new mongoose.Schema({

title:{
  type:String,
  require: true,
}
,
foods:[{
  type: mongoose.Schema.Types.ObjectId,
  ref: 'food'
}]




})

module.exports = mongoose.model('recommendation',RecommendationShema)