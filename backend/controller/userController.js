const foodCat = require("../models/foodCategory");
const Food = require("../models/food");
const User = require("../models/user");
const mongoose = require("mongoose");
const crypto = require("crypto");
const userOrder = require('../models/userOrders')
const Popular = require('../models/popular')

const TableBooking = require('../models/tableBooking')
const { json } = require("body-parser");
const moment = require('moment');

exports.menuCat = async(req,res) => {
try{
const data = await foodCat.find()
const mainCategory = data.map(dat=> dat.mainCategory);
const subCategory= data[0].subCategory;
res.json({mainCategory,subCategory,allCat:data});
}
catch(err){
  console.log("error while finding category",err);
}

}

exports.getSub = async(req,res)=>{

  const mainCat = req.query.mainCat; // <-- use query, not params
const data = await foodCat.findOne({mainCategory:mainCat});

const subCategory = data.subCategory;
return res.json({subCategory,category:data});
}

exports.getFood = async(req,res)=>{
 const mainCategory = req.query.mainCat;
  const subCategory = req.query.food;
const allFood = await Food.find({ mainCategory, subCategory});
res.json({allFood});
}


exports.getLoginInfo = async(req,res)=>{
  res.json({isLoggedIn:req.session.isLoggedIn})
}

exports.addToCard = async(req,res)=>{
try{
const userInfo = await User.findById(req.session.user._id)
const existingItem = userInfo.orders.find(order => order.food.equals(new mongoose.Types.ObjectId(req.body.id)));

if (existingItem) {
const newValue = userInfo.orders.map(obj=> obj.food.equals(new mongoose.Types.ObjectId(req.body.id)) ? {food: obj.food,
quantity: (parseInt(obj.quantity)+ parseInt(req.body.qty)).toString()} : {food: obj.food,
quantity: obj.quantity} );
 userInfo.orders = newValue;
await userInfo.save();
res.json({msg:"cart edited"})

}
else{

  userInfo.orders.push({food: new mongoose.Types.ObjectId(req.body.id),
  quantity: req.body.qty})
await userInfo.save();
res.json({msg:"cart added"})
}
}
catch(err){
  console.log("error while adding or editing add to card")
}

}
exports.getCard = async(req,res)=>{
  if(req.session.user){
    const userInfo = await User.findById(req.session.user._id).populate('orders.food')
    res.json({cartItem:userInfo.orders,orderNumber:userInfo.orders.length,userInfo:req.session.user});
  }
}




exports.deleteCart = async(req,res)=>{
  const userInfo = await User.findById(req.session.user._id)
  const order = userInfo.orders;
 const  removed = order.filter(item => item._id.toString() !== req.body.id );
  userInfo.orders = removed;
  await userInfo.save()
  res.json({msg:"deleted"})

}

exports.addReview = async(req,res)=>{
  try{
  const food = await Food.findById(req.body.id)
  if(req.session.user._id){
     if(req.body.userReview){
     const obj = {
      user:req.session.user._id,
      review: req.body.userReview
     }
   
      food.userReview.unshift(obj)
   const data = await food.save();
   res.json({msg:"sucessfuly added review"})
  }
  }
}
  catch(err){
    console.log("error while adding review",err)
  }
}


exports.getReview = async(req,res)=>{
  
 const food = await Food.findById(req.query.id).populate('userReview.user')

 res.json({foodReviews: food.userReview, userId:req.session.user._id});
   
}


exports.deleteReview = async(req,res)=>{
  //  const id = new mongoose.Types.ObjectId(req.body.reviewId)
 const food = await Food.findById(req.body.foodId);
  const filteredReview = food.userReview.filter(food=> food._id.toString() !== req.body.reviewId)
food.userReview = filteredReview;
response = await food.save();
res.json({msg:"deleted review"})

}


exports.bookTable = async(req,res)=>{

const bookTable = new TableBooking({user:req.session.user._id,date:req.body.date,time:req.body.time,peoples:req.body.peoples});
const user = await User.findById(req.session.user._id);

const response = await bookTable.save();

const now = moment();
const dateTime = now.format('YYYY-MM-DD HH:mm:ss')
user.notification.unshift({msg:`Your table for ${req.body.peoples} people has been booked on ${req.body.date} at ${Number(req.body.time)>=12?Number(req.body.time)-12+" PM":Number(req.body.time)+" AM"}.
Hope to see you soon! 🤗🍴`,dateTime,read:false});
await user.save();


}

exports.bookDetails = async(req,res)=>{
const data = await TableBooking.find();
const bookStatus = data.find(obj=> obj.user._id.equals(req.session.user._id));

if(bookStatus){
res.json({bookStatus})
}

}

exports.initOrder = async(req,res)=>{

const check = await userOrder.find()

const exist = check.find(order=> order.userId.equals(req.session.user._id) && order.payment === "Pending")

const uuid = req.body.uuid;

if(!exist){
const order = new userOrder({userId:req.session.user._id, payment:"Pending",orderStatus:"Pending",fullName:req.body.fullName,email:req.body.email,phone:req.body.phone,address:req.body.address,uuid:req.body.uuid})
const response = await order.save()
}else{

const update = await userOrder.findByIdAndUpdate(exist._id,{uuid:req.body.uuid,fullName:req.body.fullName,email:req.body.email,phone:req.body.phone,address:req.body.address},{ new: true } )
await update.save()
}

  try{
  const userInfo = await User.findById(req.session.user._id).populate('orders.food')
  const product_code = "EPAYTEST";


  const transaction_uuid = uuid;
  const secretKey ="8gBm/:&EnhH.1/q";

let amount = 0;
let tax_amount = 0;
let product_service_charge = 0
let product_delivery_charge = 150



 userInfo.orders.forEach(order => {
  amount += order.food.price * Number(order.quantity);

 });
 let total_amount = amount + tax_amount + product_service_charge + product_delivery_charge;
 const message = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;

const hmac = crypto.createHmac("sha256", secretKey);
hmac.update(message);
const signature = hmac.digest("base64");
res.json({product_code,transaction_uuid,signature,amount,tax_amount,product_service_charge,product_delivery_charge,total_amount})
  }
  catch(err){
    console.log("error while making signature")
  }

}




exports.paymentDone = async (req, res) => {

try{
const order = await userOrder.findOne({ uuid: req.body.transaction_uuid});
const user = await User.findById(req.session.user._id);
const userOrders = user.orders;

order.payment = "Fulfilled";
order.orders = userOrders;
const orderSuccess = await order.save();
user.orders = [];
const now = moment();
const dateTime = now.format('YYYY-MM-DD HH:mm:ss')
user.notification.unshift({msg:"Thank you for your order! 🍽️ Your food is on the way and will arrive in approximately 1 hour!😋”",dateTime,read:false});
const removed = await user.save();
res.json({ message: "Order saved successfully"});
}
catch(err){
  console.log("error while payment",err)
}
}



exports.getNotification = async(req,res)=>{
  try{
const response = await User.findById(req.session.user._id).populate('notification.ratingItems')
let checkRead = response.notification.map(notification=> notification.read == false? 1 : 0)
let unread = 0;
checkRead.forEach(notification=>{
  unread += notification;
})
res.json({notification:response.notification,unread})}
catch(err){
  console.log("User not login")
}
}


exports.notificationRead = async(req,res)=>{
const response = await User.findById(req.session.user._id)
response.notification.forEach(notification => {
  if (!notification.read) {
    notification.read = true; // mark as read
  }
});
const data = await response.save()
res.json({msg:"readed"})

}

exports.myRateing =async(req,res)=>{
  const notificationId = req.body.notificationId;
 const foodId = req.body.food;
 const food = await Food.findById(foodId);
 let totalRate = 0;
 food.ratingsNumber.push(req.body.selectedRating);
 food.ratingsNumber.forEach(rate=> totalRate += rate)
const CurrentRate = totalRate/food.ratingsNumber.length;
food.ratings = CurrentRate;
 const doneRating = await food.save();

const allFood = await Food.find();

const top = []

for(let i=0;i<4;i++){
let big = 0;
let foodId;
allFood.forEach(item=>{
   const id = item._id.toString()

  if(id !== top[0]?.toString() && id !== top[1]?.toString() && id !==top[2]?.toString()){
    if(item.ratings>=big && item.ratings !=0){
        big = item.ratings;
        foodId = item._id
    }
  }
})

top.push(foodId)
}
await Popular.deleteMany({});
for(id of top){
  const top = new Popular({foodId:id});
  await top.save()
}
const user = await User.findById(req.session.user._id)

for(notification of user.notification){

  if(notification._id.toString() === notificationId){
    const updatedItem = notification.ratingItems.filter(food=> food.toString()!== foodId)
       notification.ratingItems = updatedItem;
       const notificationUpdated = await user.save();
       const findNotification = await User.findById(req.session.user._id).populate('notification.ratingItems');
       const response = findNotification.notification.filter(item=> notificationId === item._id.toString())

       res.json({msg:"you rated",remainingItem:response[0].ratingItems,notificationId})
  }

};

}


exports.getTopFood = async(req,res)=>{
  const popular = await Popular.find().populate('foodId')
  
  res.json({data:popular})
 
}

exports.getRandomReviews = async(req,res)=>{

const foods = await Food.find();
const foodReview = [];

for (const food of foods) {
  if (food.userReview.length > 0) {

    const randomIndex = Math.floor(Math.random() * food.userReview.length);
    const randomReview = food.userReview[randomIndex];

    const userInfo = await User.findById(randomReview.user);

    const obj = {
      username: userInfo.firstname,
      userProfile: userInfo.profile,
      food: food.name,
      foodlocation: food.location,
      review: randomReview.review
    };
    

    foodReview.push(obj);
  }

}

 
res.json({foodReview})
}


exports.getsearch = async(req,res)=>{
let search = req.query.food;
const food = await Food.find({
  name:{$regex:search,$options:"i"}
})

res.json({food})
}