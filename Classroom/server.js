const express=require("express");
const app=express();
const session=require("express-session");
const SessionOption={secret:"mysupersecretstring", resave: false,saveUninitialized: true};
const flash=require("connect-flash");
const path=require("path");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));


app.use(session(SessionOption));
app.use(flash());

app.get("/register",(req,res)=>{
    let{name="Anonymous"}=req.query;
    req.session.name=name;
    if(name==="Anonymous"){
        req.flash("error","user not Found");
    }else{
        req.flash("success","User registered Successfully")
    }
    req.flash("info","Flash is back");
    res.redirect("/hello");
});

app.get("/hello",(req,res)=>{
    res.locals.errmsg=req.flash("error");
    res.locals.successmsg=req.flash("success");
    res.render("page.ejs",{name:req.session.name});
});

app.get("/reqcount",(req,res)=>{
   if(req.session.count){
    req.session.count++;
   }else{
     req.session.count=1;
   }
    res.send(`request send ${req.session.count} times`);
})
app.get("/test",(req,res)=>{res.send("test success")});
app.listen(3000,()=>{
    console.log("server is running");
})