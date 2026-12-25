const express=require("express");
const router=express.Router();
const wrapAsync=require("../util/wrapAsync.js");
const Listing=require("../models/listing.js");
const methodOverride =require('method-override');
const Expresserror=require("../util/Expresserror.js");
const{ValidateListing,isloggedin,isowner}=require("../middleware.js");
const listingController=require("../controller/listing.js");


//show route
router.get("/",wrapAsync(listingController.index));           // "/listings already called from app.js"
//new listing route
    //form for new listing appears 
    router.get("/new",isloggedin,listingController.renderNewForm);

//after new listing submission
    router.post("/",isloggedin,ValidateListing,wrapAsync(listingController.createListing) );

// Edit route 
   //edit form appears with placeholded data
    router.get("/:id/edit",isloggedin,isowner,wrapAsync(listingController.renderEditForm));

// update Listing route
    router.put("/:id",isloggedin,isowner,ValidateListing, wrapAsync(listingController.updateListing));

// show route
    router.get("/:id",wrapAsync(listingController.showListing));
    

//delete route
    router.delete("/:id", isloggedin,isowner,wrapAsync(listingController.deleteListing));

           
            module.exports=router;