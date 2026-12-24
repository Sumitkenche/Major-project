const mongoose=require("mongoose");//require mongoose,data,model
const initData=require("./data.js");
const Listing=require("../models/listing.js");

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/airbnb_mini");
}

main()
.then((res)=>{console.log("Connection successfull")})
.catch((err)=>{console.log(err)});

const initDB=async()=>{
    await Listing.deleteMany({});
    let modifiedData=initData.data.map((obj)=>(
        {...obj,
        owner:"6b260efa9b9713eb26248d0c"
        }));
    await Listing.insertMany(modifiedData);
    console.log("Now data is  initialized ");
    console.log(initData.data);
}

initDB(); 