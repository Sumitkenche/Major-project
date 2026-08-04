const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("./models/listing.js");
const path=require("path");
const methodOverride =require('method-override');
const ejsMate=require("ejs-mate");

app.use(express.static(path.join(__dirname,"/public")));
app.set("view engine","ejs");
app.engine("ejs",ejsMate);
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/airbnb_mini")
}
main().then(()=>{
    console.log("connsected to airbnb_mini");
}).catch((err)=>{console.log(err)});

//root route
app.get("/",(req,res)=>{
    res.send("request to root route working");
});

//show route
app.get("/listings",async (req,res)=>{
    const alllistings=await Listing.find({});
    res.render("listings/index.ejs",{alllistings});    
});

//new listing route
          //form for new  appears 
app.get("/listings/new",(req,res)=>
{
    res.render("listings/new.ejs");
});

         //after new listing submission
app.post("/listings",async(req,res)=>{
    const newListing=new Listing(req.body.listing);
  await  newListing.save();
    res.redirect("/listings");
});
 // Edit route 
              //edit form appears with placeholded data
app.get("/listings/:id/edit",async (req,res)=>{
    let {id}=req.params;
   const listing=  await  Listing.findById(id);
   
    res.render("listings/edit.ejs",{listing});
});

// update data and show
app.put("/listings/:id",async(req,res)=>{
    let {id}=req.params;
     await Listing.findByIdAndUpdate(id,{...req.body.listing});

    res.redirect("/listings")

});

// show raoute
app.get("/listings/:id", async (req,res)=>{
    let {id}=req.params;
    const listings= await Listing.findById(id);
    res.render("listings/show.ejs",{listings});
});
//delete route
app.delete("/listings/:id", async(req,res)=>{
    let {id}=req.params;
    let deletedlisting=await Listing.findByIdAndDelete(id);
    console.log(deletedlisting);
    res.redirect("/listings");

});




            // app.use("/testListing",(req,res)=>{
            //     const samplelisting=new Listing({
            //         title:"My new villa ",
            //         :"By the beach",
            //         price: 1200,
            //         location:"calangute,Goa ",
            //     description    country:"India",
            //     });
            // samplelisting.save()
            // .then((res)=>{console.log(res);})
            // .catch((err)=>{console.log(err)});
            // console.log("sample was saved");
            // res.send("Tested Sucessfully");
            // });

app.listen(3000,()=>{
    console.log("server is listening to port 3000");
});