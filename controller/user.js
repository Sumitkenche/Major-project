const User=require("../models/user.js");

module.exports.renderSignupForm=(req,res)=>
    {
       res.render("users/signup.ejs");
    };


module.exports.registerUser=async(req,res)=>
    {
        try
        {
            let { username,email,password}=req.body;
            const newuser=new User({email,username});
            const reguser=await User.register(newuser,password);
            console.log(reguser); // user data stored in db
            // now session is created by login 
            req.login(reguser,(err)=>
            {
                if(err)
                {
                    next(err);
                }
                req.flash("success","Successfull sign up");
                res.redirect("/listings"); // logs in  direct from signup

            });
            
        }catch(e)
        {
            req.flash("error",e.message);
            res.redirect("/signup");
        }
    };

module.exports.renderLoginForm=(req,res)=>
    {
       res.render("users/login.ejs");
    };

module.exports.loginUser=async(req,res)=>
    {
        req.flash("success","Logged in successfully");
        console.log(req.user);
        let redirectUrl=res.locals.redirectUrl || "/listings";
        delete req.session.redirectUrl;
        res.redirect(redirectUrl);
    };

module.exports.logoutUser=(req,res)=>
    {
        req.logout((err)=>
            {
            if(err){
                return next(err);
            }
            req.flash("success","You are logged out ");
            res.redirect("/listings");
            }
        );
    };