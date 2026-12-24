const express=require("express");
const router=express.Router();
const wrapAsync=require("../util/wrapAsync.js");
const Listing=require("../models/listing.js");
const methodOverride =require('method-override');
const Expresserror=require("../util/Expresserror.js");
const{ValidateListing,isloggedin,isowner}=require("../middleware.js");
//show route
router.get("/",            // "/listings already called from app.js"
    wrapAsync(async (req,res)=>
        {
        const alllistings=await Listing.find({});
        res.render("listings/index.ejs",{alllistings});    
        }
    ));
//new listing route
    //form for new  appears 
    router.get("/new",isloggedin,(req,res)=>
    {
        res.render("listings/new.ejs");
    });

//after new listing submission
    router.post("/",
    ValidateListing,
    wrapAsync(async(req,res,next)=>
        {
            //  if(!req.body || !req.body.listing){ throw new Expresserror(400,"Send valid data for listings")}
            //  if(!req.body.listing.description){throw new Expresserror(400,"description not defined")}
            //  if(!req.body.listing.location){throw new Expresserror(400,"please specify yout location")}
            
        const newListing=new Listing(req.body.listing);
        newListing.owner= req.user._id;//req.user is currUser and its id assigned with owner:"id" on listing sschema
        await  newListing.save();
        req.flash("success","New listing created");
        res.redirect("/listings");
        }
    ));
// Edit route 
   //edit form appears with placeholded data
    router.get("/:id/edit",
        isloggedin,
        isowner,
    wrapAsync(async (req,res)=>
        {
        let {id}=req.params;
        const listing=  await  Listing.findById(id);
        if(!listing){
            req.flash("error","Listing Does not exist");
            return res.redirect("/listings");
        }
        res.render("listings/edit.ejs",{listing});
         }
    ));

// update data and show
    router.put("/:id",
    isloggedin,
    isowner,
    ValidateListing,
    wrapAsync(async(req,res)=>
        {
        let {id}=req.params;
        await Listing.findByIdAndUpdate(id,{...req.body.listing});
        req.flash("success","listing updated")
        res.redirect("/listings")
        }
    ));

// show route
    router.get("/:id",wrapAsync(async (req,res)=>{
        let {id}=req.params;
        const listings= await Listing.findById(id)   // reviews n author in nested populate
        .populate({path:"reviews",populate:{path:"author",}})
        .populate("owner");
        console.log(listings);
        if(!listings){
            req.flash("error","Listing does not exist");
           return res.redirect("/listings");
        }
        res.render("listings/show.ejs",{listings});
        }
    ));

//delete route
    router.delete("/:id", 
        isloggedin,
        isowner,
        wrapAsync(async(req,res)=>{
        let {id}=req.params;
        let deletedlisting=await Listing.findByIdAndDelete(id);
        req.flash("success","One listing deleted");
        console.log(deletedlisting);
        res.redirect("/listings");
        }
    ));

           
            module.exports=router;