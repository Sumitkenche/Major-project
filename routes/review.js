const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../util/wrapAsync.js");
const Listing=require("../models/listing.js");
const Review = require("../models/review.js");
const methodOverride =require('method-override');
const Expresserror=require("../util/Expresserror.js");
const {isloggedin,validateReview,isreviewauthor} = require("../middleware.js");
const reviewController=require("../controller/review.js");




//reviews posting

    router.post("/",isloggedin,validateReview,wrapAsync(reviewController.createReview));
//review Deleting 
    router.delete("/:reviewId",isloggedin,isreviewauthor,wrapAsync(reviewController.deleteReview));

    module.exports=router;
    