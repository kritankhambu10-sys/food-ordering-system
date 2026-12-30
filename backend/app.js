const express = require('express');
const app = express();
const session = require('express-session');
const MongoDBStore = require('connect-mongodb-session')(session);
const cors = require('cors');
const mongoose = require('mongoose');
const multer = require('multer');
const authRouter = require('./routes/authRouter');
const hostRouter = require('./routes/hostRouter');
const userRouter = require('./routes/userRouter')
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/profile', express.static(path.join(__dirname, 'profile')));
app.use('/categoryImage', express.static(path.join(__dirname, 'categoryImage')));

console.log(__dirname);
// ----------------------------
// FIX 1: Your frontend URL
// Change this to whatever you ACTUALLY see in your browser.
// Example: http://127.0.0.1:5500
// ----------------------------


// ----------------------------
// FIX 2: CORS SETTINGS
// ----------------------------
app.use(cors({
  origin: "http://127.0.0.1:5200",
  credentials: true
}));


// ----------------------------
// FIX 3: JSON parsing
// ----------------------------
app.use(express.json());

// ----------------------------
// FIX 4: Session store
// ----------------------------
const DATA_PATH = "mongodb+srv://root:9869@coding.htfqavx.mongodb.net/food?appName=Coding";




const store = new MongoDBStore({
  uri: DATA_PATH,
  collection: "session"
});

// ----------------------------
// FIX 5: EXPRESS-SESSION CONFIG
// Must include cookie, sameSite, secure:false
// ----------------------------
app.use(session({
  secret: "foodorderingapp",
  resave: false,
  saveUninitialized: false,
  store: store,
  cookie: {
    secure: false,        // IMPORTANT for localhost
    httpOnly: true,
    sameSite: "lax",      // IMPORTANT for cross-origin session
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}));

// ----------------------------
app.use(authRouter);
app.use('/host',hostRouter)
app.use(userRouter)
// ----------------------------
mongoose.connect(DATA_PATH)
  .then(() => {
    const PORT = 3002;
    app.listen(PORT, () => {
      console.log(`server start: http://127.0.0.1:${PORT}`);
    });
  })
  .catch(err => {
    
    console.log("Error while connecting to DB:", err);
  });
