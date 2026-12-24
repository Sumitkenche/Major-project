  const Listing=require("./models/listing.js");
  const Expresserror=require("./util/Expresserror.js");
  const{listingSchema,reviewschema}=require("./schema.js");
  const Review = require("./models/review.js");
  
    module.exports.isloggedin= (req,res,next)=>
        {
            // console.log(req.path,"-----",req.originalUrl);
            if(!req.isAuthenticated())
                {
                    req.session.redirectUrl=req.originalUrl;
                     let redirectUrl;

                    if(req.method === "GET")
                        {
                            redirectUrl=req.originalUrl.split("?")[0];
                        }else
                        {01
                            const referer=req.get("referer");
                            if(referer)
                                {
                                    redirectUrl=new URL(referer).pathname;
                                }
                        }

                    req.session.redirectUrl=redirectUrl || "/listings";
                    req.flash("error","You must log in first");
                return  res.redirect("/login");
                }
                next();
        }

    module.exports.saveRedirectUrl=(req,res,next)=>
        {
            if(req.session.redirectUrl)
               {
                    res.locals.redirectUrl=req.session.redirectUrl;
               }
            next();
        }

    module.exports.isowner=async(req,res,next)=>
        {
            let{id}=req.params;
            let listing= await Listing.findById(id);
            if(!listing.owner.equals(res.locals.currUser._id))
                {
                    req.flash("error","You do not have permission");
                    return res.redirect(`/listings/${id}`);
                } 
            next();
        }
  
    module.exports.ValidateListing=(req,res,next)=>
        {
            let {error}=listingSchema.validate(req.body);
            if(error)
                {
                    let errmsg=error.details.map((el)=>el.message).join(",");
                    throw new Expresserror(404, errmsg);
                }else{
                    next();
                }
        }

    module.exports.validateReview=(req,res,next)=>
        {
            let {error}=reviewschema.validate(req.body);
            if(error)
                {
                    let errmsg=error.details.map((el)=>el.message).join(",");
                    throw new Expresserror(404,errmsg);
                }else{
                    next();
                }
        }
    
    module.exports.isreviewauthor=async(req,res,next)=>
        {
            let{id,reviewId}=req.params;
            let review= await Review.findById(reviewId);
            if(!review.author.equals(res.locals.currUser._id))
                {
                    req.flash("error","You do not have permission to access review ");
                    return res.redirect(`/listings/${id}`);
                } 
            next();
        }

