const express = require('express')
const auth = express.Router();
const authController = require('../controller/authController')
const multer = require('multer')




const randomString = (length) => {
  const characters = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

const storage = multer.memoryStorage(); // file stays in memory
const fileFilter = (req, file, cb) => {
  if (['image/png', 'image/jpeg', 'image/jpg'].includes(file.mimetype)) {
    cb(null, true);
  } else {
    req.profileError = "Only image files are allowed";
    cb(null, false);
  }
};

const profileUpload = multer({ storage, fileFilter });


const porfileUpload = multer({ storage, fileFilter });

auth.post("/register",porfileUpload.single('profilePicture'),authController.register)
auth.post("/login",authController.login)
auth.get("/logout", authController.logout);
auth.get("/status", authController.status);


module.exports = auth;