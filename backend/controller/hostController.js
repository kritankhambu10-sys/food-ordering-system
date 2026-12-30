const foodCat = require("../models/foodCategory");
const Food = require("../models/food");
const path = require("path");
const rootPath = require("../utils/rootpath");
const fs = require("fs");
const rootpath = require("../utils/rootpath");
const { error } = require("console");
const Recommendation = require('../models/rcommendation');
const rcommendation = require("../models/rcommendation");
const User = require('../models/user');
const bookTable = require('../models/tableBooking')
const mongoose = require("mongoose");
const Orders = require('../models/userOrders')
const moment = require('moment');


exports.addMainCategory = async (req, res) => {
  const photos = req.files;
  const mainCategory = req.body.mainCategory;
  const optionImage = photos.optionImage[0].path;
  const backgroundImage = photos.backgroundImage[0].path;
  const newCat = new foodCat({ mainCategory, optionImage, backgroundImage });
  const response = await newCat.save();
};

exports.getMainCategory = async (req, res) => {
  const categories = await foodCat.find({}, "mainCategory -_id");
  const arr = categories.map((cat) => cat.mainCategory);
  res.json({ mainOptions: arr });
};

exports.getSubCategory = async(req,res)=>{
try{
  const mainCat = req.query.mainCat; // <-- use query, not params
const data = await foodCat.findOne({mainCategory:mainCat});

const subCategory = data.subCategory;
res.json({subCategory,category:data});
}
catch(err){
  console.log(err)
}
}

//from user point of view
exports.getFood = async(req,res)=>{
 const mainCategory = req.query.mainCat;
  const subCategory = req.query.food;
const allFood = await Food.find({ mainCategory, subCategory});
res.json({allFood});
}


exports.addSubCategory = async (req, res) => {
  const type = req.body.from;

  const category = await foodCat.findOne({ mainCategory: type });
  const subCategory = category.subCategory;
  const check = subCategory.includes(req.body.subCategory);
  if (!check) {
    subCategory.push(req.body.subCategory);
    await category.save();
  }
};

exports.postSubCategory = async (req, res) => {
  const category = req.body.category;
  const catDetails = await foodCat.findOne({ mainCategory: category });
  const allSubCategory = catDetails.subCategory;
  res.json({ allSubCategory });
};

exports.postDeleteCategory = async (req, res) => {
  const mainCategory = req.body.mainCategory;
  const subCategory = req.body.subCategory;
  if (subCategory) {
    try {
      const food = await foodCat.findOne({ mainCategory });
      food.subCategory = food.subCategory.filter(
        (foods) => foods !== subCategory
      );
      const data = await food.save();
      res.json({ msg: "sub Category deleted" });
    } catch (err) {
      console.log("error while deleteing sub category");
    }
  } else {
    try {
      const food = await foodCat.findOneAndDelete({ mainCategory });

      res.json({ msg: "main Category deleted" });
    } catch (err) {
      console.log("error while deleteing main Category", err);
    }
  }
};

exports.addFood = async (req, res) => {
  const { mainCategory, subCategory, name, price, description,ingredients} = req.body;
  const fileName = req.files;
 let ingredient = ingredients.slice(0, 100);
  try {
    const imageCard = fileName.imageCard[0].path;
    const imageDetail = fileName.imageDetail[0].path;

    const newFood = new Food({
      mainCategory,
      subCategory,
      name,
      price,
      description,
      ingredients:ingredient,
      location: imageCard,
      imageDetail,

    });
    const response = await newFood.save();
  } catch (error) {
    console.log(error);
  }
};

exports.getHome = async (req, res) => {
  const response = await foodCat.findOne().sort({ _id: 1 });
  const mainCategory = response.mainCategory;
  const subCategory = response.subCategory[0];

  const allFood = await Food.find({ mainCategory, subCategory });
  res.json({ allFood });
};

exports.postHome = async (req, res) => {
  const mainCategory = req.body.mainCatSelect;
  const subCategory = req.body.subCatSelect;
  const allFood = await Food.find({ mainCategory, subCategory });
  res.json({ allFood });
};

exports.editFood = async (req, res) => {
  const _id = req.body._id;

  const food = await Food.findById(_id);

  res.json(food);
};

exports.postEditFood = async (req, res) => {
  const fileName = req.files;
  const imageCardPath = fileName.imageCard;
  const imageDetailPath = fileName.imageDetail;
  const { name, price, description, ingredients, id } = req.body;
  
  let ingredient = ingredients.slice(0, 100);

 
 
 
  const food = await Food.findById(id);
  let location;
  let imageDetails;

  if (imageCardPath) {
    const pathLocation = path.join(rootpath, food.location);
    fs.unlink(pathLocation, (err) => {
      if (err) console.log("error while replaceing file name");
    });
    location = imageCardPath[0].path;
  }

  if (imageDetailPath) {
    if (food.imageDetail) {
      const imageDetailLocation = path.join(rootpath, food.imageDetail);
      fs.unlink(imageDetailLocation, (err) => {
        if (err) console.log("error while replaceing file name");
      });
    }
    imageDetails = imageDetailPath[0].path;
  }
try{
  const updatedFood = await Food.findByIdAndUpdate(
    id,
    { name, price, description,ingredients:ingredient, location, imageDetail:imageDetails},
    { new: true } // return updated document
  );
  console.log("this is updatw",updatedFood);
}
catch(err){
  console.log(err)
}

  return res.json({ msg: "edited sucessfully" });
};

exports.deleteFood = async (req, res) => {
  const id = req.body._id;
  const food = await Food.findById(id);

  const pathLocation = path.join(rootpath, food.location);
  fs.unlink(pathLocation, (err) => {
    if (err) console.log("error while replaceing file name");
  });

  const deleted = await Food.findByIdAndDelete(id);
  res.json("deleted food");
};



exports.getRecommendation = async (req, res) => {
  const data = await Recommendation.find().populate("foods");
  res.json({ data });
};

exports.addRecommendation = async (req, res) => {
  const id = req.body.arr[5];
  const titleContainer = req.body.arr[0]?.title || "";
  const firstFood = req.body.arr[1];
  const secondFood = req.body.arr[2];
  const thirdFood = req.body.arr[3];
  const fourthFood = req.body.arr[4];

 
try{
  // Fetch the full document
  if(id){
  const recommendationDoc = await Recommendation.findById(id);
  if (!recommendationDoc) return res.status(404).json({ error: "Recommendation not found" });

  // Work with the foods array
  let recommendationArr = recommendationDoc.foods;
  console.log("before", recommendationArr);

  if (titleContainer || firstFood || secondFood || thirdFood || fourthFood) {

    if (titleContainer) {
      recommendationDoc.title = titleContainer;
    }

    // Loop through food inputs
    for (let i = 1; i < 5; i++) {
      const food = req.body.arr[i];

      if (food) {
        const newFood = await Food.findOne({
          mainCategory: food.MainCat,
          subCategory: food.SubCat,
          name: food.Food
        });
        if (!newFood) continue;

     
        if (food.id && mongoose.Types.ObjectId.isValid(food.id)) {
          const objectId = new mongoose.Types.ObjectId(food.id);

         
          recommendationArr = recommendationArr.map(foodId =>
            objectId.equals(foodId) ? newFood._id : foodId
            
          );
        }
      }
    }

    // Save updated foods array back to document
    recommendationDoc.foods = recommendationArr;
    const data = await recommendationDoc.save();
    if(data){
     
    }

    console.log("after", recommendationArr);
    return res.status(200).json({ message: "Recommendation updated", recommendation: recommendationDoc });
  }

  res.status(400).json({ error: "No data to update" });
}
else{

  if(firstFood&&secondFood&&thirdFood&&fourthFood){
  const foods = [firstFood,secondFood,thirdFood,fourthFood]
  const arr = [];
  
  for(const food of foods){
const newFood = await Food.find({mainCategory:food.MainCat,subCategory:food.SubCat,name:food.Food});
arr.push(newFood[0]._id)
  }
 const r = new Recommendation({title:titleContainer,foods:arr
 })
 data = await r.save();
 res.json({msg:"added"});
}
else{
//   console.log("unfill food category in recommendation")
// }
}}}
 catch(err){
  console.log("error while adding new recommendation group",err)
 }
 
}

exports.deleteRecommendation = async (req, res) => {
 const deleteRecommendation = await Recommendation.findByIdAndDelete(req.body.id);
 res.json({msg:"deleted"})
 
}




exports.getUsers = async(req,res)=>{
  const users = await User.find();
  res.json({users});

}


exports.getbookTable = async(req,res)=>{
  try{
      const bookings = await bookTable.find().populate('user');
res.json({bookings})

  }catch(err){
    console.log("error while geting booking")
  }


}

exports.deleteTableBooking = async(req,res)=>{
  const response = await bookTable.findByIdAndDelete(req.body._id);
  res.json({msg: "deleted"})
  console.log(response)
  
}


exports.usersOrder = async(req,res)=>{
const orderDetail = await Orders.find().populate('orders.food');
res.json({orderDetail})

}

exports.updateOrderStatus =async(req,res)=>{
const order = await Orders.findById(req.body.orderID)

const user = await User.findById(req.session.user._id)

if(req.body.status === "Checkout"){
  let foodArr = [];
order.orderStatus = req.body.status;
await order.save();
order.orders.forEach(item => {
  foodArr.push(item.food);
});
const now = moment();
const dateTime = now.format('YYYY-MM-DD HH:mm:ss');
user.notification.unshift({ratingItems:foodArr,msg:"Rate the our Food😋”",dateTime,read:false});
const ratingItems = await user.save();
console.log(ratingItems)
}
else{
  console.log("not checkOut")
}
}