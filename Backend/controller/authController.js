const { check, validationResult } = require("express-validator");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const fs = require("fs");
const path = require("path");

// Helper function for random strings
const randomString = (length) => {
  const characters = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

exports.register = [
  // Validation rules
  check("firstname")
    .trim()
    .notEmpty()
    .withMessage("First name is required")
    .isLength({ min: 2 })
    .withMessage("First name must be at least 2 characters"),

  check("lastname")
    .trim()
    .notEmpty()
    .withMessage("Last name is required")
    .isLength({ min: 2 })
    .withMessage("Last name must have at least 2 letters"),

  check("emails")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email")
    .normalizeEmail(),

  check("number")
    .notEmpty()
    .withMessage("Phone Number required")
    .isLength({ min: 10 })
    .withMessage("Invalid Number"),

  check("passwords")
    .notEmpty()
    .withMessage("Password required")
    .isLength({ min: 6 })
    .withMessage("Password must contain at least 6 characters")
    .matches(/[!@#$%^&*(),.?":{}|<>]/)
    .withMessage("Password must contain one special character"),

  check("confirm_password")
    .custom((value, { req }) => value === req.body.passwords)
    .withMessage("Passwords do not match"),

  // Controller logic
  async (req, res) => {
    console.log(req)
    try {
      const errors = validationResult(req);

      // Add image error if any
      if (req.profileError) {
        errors.errors.push({
          type: 'field',
          value: '',
          msg: req.profileError,
          path: 'profilePicture',
          location: 'body'
        });
      }

      // Return validation errors
      if (!errors.isEmpty()) {
        return res.json({ errors: errors.array(), oldData: req.body });
      }

      // Check if email exists
      const { firstname, lastname, emails, passwords,number } = req.body;
      const existingUser = await User.findOne({ email: emails });
      if (existingUser) {
        return res.json({
          errors: [{ msg: "Email already exists", path: "emails" }],
        });
      }



      let location;
      // Save profile image if uploaded
      if (req.file) {
        const fileName = randomString(10) + '-' + req.file.originalname;
        filePath = path.join(__dirname, '..', 'profile', fileName);
        fs.writeFileSync(filePath, req.file.buffer); // save from memory
        location = '/profile/' + fileName
        
      }
     


      // Hash password
      const hashedPassword = await bcrypt.hash(passwords, 12);

      // Create user object
      const newUser = new User({
        firstname,
        lastname,
        email: emails,
        password: hashedPassword,
        profile: location,
        phone: number,
      });

      // Save user to DB
      await newUser.save();

      return res.json({ message: "Successfully created" });

    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
  }
];


exports.login = async (req, res) => {
  
  const email = req.body.email;
  const user = await User.findOne({ email });
  if (user) {
    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (isMatch) {
      req.session.isLoggedIn = true;
      req.session.user = user;
      res.json({isLoggedIn:req.session.isLoggedIn})
      req.session.save((err) => {
        if (err) console.log(err);
      });
    } else {
      res.json({ error: { msg: "Incorrect Password", path: "password" } });
    }
  } else {
    res.json({ error: { msg: "Invalid Email", path: "email" } });
  }
};


exports.logout =(req,res) =>{
  req.session.destroy(() => {
res.json({message: "user Logout"})
  });
}

exports.status = (req, res) => {
  res.json({ isLoggedIn: req.session.isLoggedIn === true ? true : false})
};
