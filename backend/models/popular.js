const mongoose = require('mongoose');


const popularSchema = new mongoose.Schema({
  foodId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'food'
  }
})
const Popular = mongoose.model('Popular item',popularSchema);
module.exports = Popular;
