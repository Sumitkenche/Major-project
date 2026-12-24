const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../util/wrapAsync.js");
const Listing=require("../models/listing.js");
const Review = require("../models/review.js");
const methodOverride =require('method-override');
const Expresserror=require("../util/Expresserror.js");
const {isloggedin,validateReview,isreviewauthor} = require("../middleware.js");
//reviews posting

    router.post("/",
        isloggedin,
        validateReview,
        wrapAsync(async(req,res)=>{
        let listing= await Listing.findById(req.params.id);
        let newReview=new Review(req.body.review);
        newReview.author=req.user._id;
        
        listing.reviews.push(newReview);
        await newReview.save();
        await listing.save();
        console.log(newReview);
        req.flash("success","New review created");
        res.redirect(`/listings/${listing._id}`);
        }
    ));
//review Deleting 
    router.delete("/:reviewId",
        isloggedin,
        isreviewauthor,
        wrapAsync(async(req,res)=>{
        let{id,reviewId}=req.params;
        await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});//ID matching with review is pulled 
        await Review.findByIdAndDelete(reviewId);
        req.flash("success","Review deleted ");
        res.redirect(`/listings/${id}`);
        }
    ));

    module.exports=router;
    