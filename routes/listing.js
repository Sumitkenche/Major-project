const express=require("express");
const router=express.Router();
const wrapAsync=require("../util/wrapAsync.js");
const Listing=require("../models/listing.js");
const methodOverride =require('method-override');
const Expresserror=require("../util/Expresserror.js");
const{ValidateListing,isloggedin,isowner}=require("../middleware.js");
const listingController=require("../controller/listing.js");

const multer=require("multer");
const {storage}=require("../cloudConfig.js");
const upload=multer({storage});

router.get("/new",isloggedin,listingController.renderNewForm);

router
    .route("/")
    .get(wrapAsync(listingController.index)) //index route
    .post(isloggedin,upload.single('listing[image]'),ValidateListing,wrapAsync(listingController.createListing)); //render new listing
  
//new listing route
    //form for new listing appears 
    

router
    .route("/:id")
    .put(isloggedin,isowner,ValidateListing,upload.single('listing[image]'), wrapAsync(listingController.updateListing))  // render updated listing
    .get(wrapAsync(listingController.showListing)) // Show route
    .delete( isloggedin,isowner,wrapAsync(listingController.deleteListing));

// Edit route 
   //edit form appears with placeholded data
    router.get("/:id/edit",isloggedin,isowner,wrapAsync(listingController.renderEditForm));
            module.exports=router;