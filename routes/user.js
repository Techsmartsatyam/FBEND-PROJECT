const express = require("express");
const router= express.Router();
const User=require("../models/user.js");
const passport=require("passport");
const{saveRedirectUrl} = require("../middleware.js");
const UserController= require("../controller/user.js");
router.get("/signup",UserController.SignUpRender);
// signup route
router.post("/signup",UserController.SignUp);

router.get("/login",UserController.LoginRender);
router.post("/login",
   saveRedirectUrl,
    passport.authenticate("local",
    {failureRedirect:'/login',
    failureFlash:true
}),
   UserController.Login);
router.get("/logout",UserController.Logout);
module.exports = router;