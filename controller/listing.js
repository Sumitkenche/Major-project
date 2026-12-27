const Listing=require("../models/listing.js");

module.exports.index=async (req,res)=>
        {
        const alllistings=await Listing.find({});
        res.render("listings/index.ejs",{alllistings});    
        };

module.exports.renderNewForm=(req,res)=>
        {
            res.render("listings/new.ejs");
        };

module.exports.createListing=async(req,res,next)=>
        {   //  if(!req.body || !req.body.listing){ throw new Expresserror(400,"Send valid data for listings")}
            //  if(!req.body.listing.description){throw new Expresserror(400,"description not defined")}
            //  if(!req.body.listing.location){throw new Expresserror(400,"please specify yout location")}
           let url= req.file.path;
           let filename=req.file.filename;
         
            const newListing=new Listing(req.body.listing);
            newListing.owner= req.user._id;  //req.user is currUser and its id assigned with owner:"id" on listing sschema
            newListing.image={url,filename};
            await  newListing.save();
            req.flash("success","New listing created");
            res.redirect("/listings");
        };
    
module.exports.renderEditForm=async (req,res)=>
        {
            let {id}=req.params;
            const listing=  await  Listing.findById(id);
            if(!listing)
                {
                    req.flash("error","Listing Does not exist");
                    return res.redirect("/listings");
                }
            let originalImgUrl=listing.image.url;
            originalImgUrl=originalImgUrl.replace("/upload","/upload/w_250");

            res.render("listings/edit.ejs",{listing,originalImgUrl});
         };

module.exports.updateListing=async(req,res)=>
        {
            let {id}=req.params;
            let listing =await Listing.findByIdAndUpdate(id,{...req.body.listing});

            if(typeof req.file != "undefined"){
            let url=req.file.path;
            let filename=req.file.filename;
            listing.image={url,filename};
            await listing.save();
            }
            req.flash("success","listing updated");
            res.redirect("/listings");
        };

module.exports.showListing=async (req,res)=>
       {
            let {id}=req.params;     //id of selected listing from body of request
            const listings= await Listing.findById(id)             
            .populate({path:"reviews",populate:{path:"author",}})  // reviews n author in nested populate and then owner of listing also
            .populate("owner");
            console.log(listings);
            if(!listings){
                req.flash("error","Listing does not exist");
            return res.redirect("/listings");
            }
            res.render("listings/show.ejs",{listings}); //show ejs 
        }

module.exports.deleteListing=async(req,res)=>
       {
            let {id}=req.params;
            let deletedlisting=await Listing.findByIdAndDelete(id);
            req.flash("success","One listing deleted");
            console.log(deletedlisting);
            res.redirect("/listings");
        }