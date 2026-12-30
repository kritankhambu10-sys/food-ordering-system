const express = require('express');
const hostRouter = express.Router()
const hostController = require('../controller/hostController');
const multer = require('multer')



const randomString = (length) => {
  const characters = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

const storage = multer.diskStorage({
  destination: (req,file,cb)=>{
    cb(null,"uploads");
  },
  filename:(req,file,cb)=>{
    cb(null,randomString(10)+'-'+file.originalname);
  }
})



const storageMain = multer.diskStorage({
  destination: (req,file,cb)=>{
    cb(null,"categoryImage");
  },
  filename:(req,file,cb)=>{
    cb(null,randomString(10)+'-'+ file.originalname);
  }
})


const fileFilter = (req,file,cb) => {
  if(['image/png',"image/jpeg","image/jpg"].includes(file.mimetype)){
    cb(null,true)
  }
  else{
    cb(null,false);

  }
}

const upload = multer({ storage, fileFilter });
const mainCat = multer({ storage:storageMain, fileFilter });



hostRouter.post("/addMainCategory",    mainCat.fields([
        { name: "optionImage", maxCount: 1 },
        { name: "backgroundImage", maxCount: 1 }
    ]),hostController.addMainCategory)

hostRouter.get("/getMainCategory",hostController.getMainCategory)

hostRouter.get("/getSubCategory",hostController.getSubCategory)

hostRouter.get("/getFood",hostController.getFood)

hostRouter.post("/addRecommendation",hostController.addRecommendation)
hostRouter.get("/getRecommendation",hostController.getRecommendation)
hostRouter.post("/deleteRecommendation",hostController.deleteRecommendation)

hostRouter.post("/postSubCategory",hostController.postSubCategory)
hostRouter.post("/postDeleteCategory",hostController.postDeleteCategory)


hostRouter.post("/addSubCategory",hostController.addSubCategory)
hostRouter.post("/addFood",upload.fields([
  {name:"imageCard", maxCount: 1},
 { name:"imageDetail", maxCount: 1}
]), hostController.addFood);
hostRouter.get("/getHome", hostController.getHome);
hostRouter.post("/postHome", hostController.postHome);

hostRouter.post("/getEditFood", hostController.editFood);

hostRouter.post("/postEditFood",upload.fields([
  {name:"imageCard", maxCount: 1},
 { name:"imageDetail", maxCount: 1}
]), hostController.postEditFood);
hostRouter.post("/deleteFood", hostController.deleteFood);

hostRouter.get("/getUsers",hostController.getUsers);
hostRouter.get("/getbookTable",hostController.getbookTable);
hostRouter.post("/deleteTableBooking",hostController.deleteTableBooking);
hostRouter.get("/usersOrder",hostController.usersOrder);
hostRouter.post("/updateOrderStatus",hostController.updateOrderStatus);

module.exports = hostRouter;