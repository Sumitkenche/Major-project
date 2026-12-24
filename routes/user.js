const express=require("express");
const router=express.Router();
const User=require("../models/user.js");
const wrapAsync = require("../util/wrapAsync.js");
const passport=require("passport");
const { saveRedirectUrl } = require("../middleware.js");

router.get("/signup",(req,res)=>{
    res.render("users/signup.ejs");
});

router.post("/signup", 
    wrapAsync(async(req,res)=>
        {
        try{
             let { username,email,password}=req.body;
            const newuser=new User({email,username});
            const reguser=await User.register(newuser,password);
            console.log(reguser); // user data stored in db
            // now session is created by login 
            req.login(reguser,(err)=>{
                if(err){next(err);}
                req.flash("success","Successfull sign up");
                res.redirect("/listings"); // logs in  direct from signup

            })
            
           }catch(e)
           {
                req.flash("error",e.message);
                res.redirect("/signup");
            }
       }
));

router.get("/login",(req,res)=>{
    res.render("users/login.ejs");
});

router.post(
    "/login",
    saveRedirectUrl,
    passport.authenticate("local",{
        failureRedirect:"/login",
        failureFlash:true,
    }),
        async(req,res)=>{
            req.flash("success","Logged in successfully");
            console.log(req.user);
            let redirectUrl=res.locals.redirectUrl || "/listings";
            delete req.session.redirectUrl;
            res.redirect(redirectUrl);
});

router.get("/logout",(req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","You are logged out ");
        res.redirect("/listings");
    });
})

module.exports=router;