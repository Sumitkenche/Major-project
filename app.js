if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}


const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("./models/listing.js");
const path=require("path");
const methodOverride =require('method-override');
const ejsMate=require("ejs-mate");
const wrapAsync=require("./util/wrapAsync.js");
const Expresserror=require("./util/Expresserror.js");
const{listingSchema,reviewschema}=require("./schema.js");
const Review = require("./models/review.js");

const listingsroute=require("./routes/listing.js");
const reviewroute=require("./routes/review.js");
const userroute=require("./routes/user.js");

const session=require("express-session");
const MongoStore = require('connect-mongo').default;
const flash=require("connect-flash");

const passport=require("passport");
const passportLocal=require("passport-local");
const User=require("./models/user.js");

    app.use(express.static(path.join(__dirname,"/public")));
    app.set("view engine","ejs");
    app.engine("ejs",ejsMate);
    app.set("views",path.join(__dirname,"views"));
    app.use(express.urlencoded({extended:true}));
    app.use(express.json());
    app.use(methodOverride("_method"));
  
    const dburl=process.env.ATLASDB_URL;

    async function main(){
        await mongoose.connect(dburl);
    }
    main().then(()=>{console.log("connected to airbnb_mini");})
        .catch((err)=>{console.log(err) });

    const store=MongoStore.create({mongoUrl:dburl,
        crypto:{secret:process.env.SECRET},
        touchAfter:24*3600,}
        );
    store.on("error",(err)=>{console.log("error in mongo session store",err)});
    const sessionOptions={store,
        secret:process.env.SECRET, resave:false, saveUninitialized:true,
        cookie:{
            expires:Date.now() + 7 *24*60*60*1000,
            maxAge:7*24*60*60*1000,
            httpOnly:true,
        }
    }
    //root route
    // app.get("/",(req,res)=>{res.send("request to root route working");});
    app.use(session(sessionOptions));
    app.use(flash());
    app.use(passport.initialize());
    app.use(passport.session());
    
    passport.use(new passportLocal(User.authenticate()));
    passport.serializeUser(User.serializeUser());
    passport.deserializeUser(User.deserializeUser());
   
    app.use((req,res,next)=>{
        res.locals.success=req.flash("success");
        res.locals.error=req.flash("error");
        res.locals.currUser=req.user;
        next();
    })
    // app.get("/demouser",async(req,res)=>{
    //     const fakeuser=new User({
    //         email:"abc@gmail.com",
    //         username:"abc",
    //     });
    //     let registeruser= await User.register(fakeuser,"pass@123");
    //     res.send(registeruser);
    // });

    app.use("/listings",listingsroute);
    app.use("/listings/:id/reviews",reviewroute);
    app.use("/",userroute); 
    

    app.all("/{*splat}",(req,res,next)=>{ next(new Expresserror(404, "page not found"));});
    app.use((err,req,res,next)=>{
        let{statusCode=500,message="Something went wrong"}=err;
        // console.log(err.message);
        res.status(statusCode).render("error.ejs",{message});
    });
    app.listen(3000,()=>{console.log("server is listening to port 3000");});






