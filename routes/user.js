const express=require("express");
const router=express.Router();
const User=require("../models/user.js");
const wrapAsync = require("../util/wrapAsync.js");
const passport=require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController=require("../controller/user.js");


router
    .route("/signup")
    .get(userController.renderSignupForm)    //get req for signup form
    .post( wrapAsync(userController.registerUser));  // signup user

router
   .route("/login")
   .get(userController.renderLoginForm)  //get login form
   .post(saveRedirectUrl                
                ,passport.authenticate("local",{failureRedirect:"/login",failureFlash:true,}) 
                ,userController.loginUser)        //login the user

router.get("/logout",userController.logoutUser);

module.exports=router;