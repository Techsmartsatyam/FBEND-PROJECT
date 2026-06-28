if(process.env.NODE_ENV!="production"){
require('dotenv').config();
}
console.log(process.env.SECRET);
const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("./models/listing.js");
const path=require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const {listingSchema,reviewSchema}= require("./schema.js");
const{IsoLoggedIn}= require("./middleware.js");
const{OwnerInfo}= require("./middleware.js");

const Review = require("./models/review.js");
// this is the router
const listings= require("./routes/listing.js");
const reviews=require("./routes/review.js");
const user=require("./routes/user.js");
const bookingRoutes = require("./routes/booking.js");
// 
const session= require("express-session");
const MongoStore = require('connect-mongo').default;
const flash = require("connect-flash");
const passport=require("passport");
const LocalStrategy= require("passport-local");
const User= require("./models/user.js");
// console.log(Review);
const { register } = require("module");
// const MONGO_URL="mongodb://127.0.0.1:27017/FBEND";
const dburl=process.env.ATLASDB_URL;

main().then( () =>{
    console.log("Connected to DB");
})
.catch( (err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect(dburl)
}
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

const store = MongoStore.create({
    mongoUrl: dburl,
    touchAfter: 24 * 3600
});

store.on("error", (err) => {
    console.log("SESSION STORE ERROR:", err);
});
const sessionOptions = {
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now() + 7 *24*60*60*1000,
        maxAge: 7 *24*60*60*1000,
        httpOnly:true,
    },
};
app.get("/",(req,res) => {
    // res.send("Hi I'm LocalHost :");
    res.render("./listings/home.ejs");
});


app.use(session(sessionOptions));
app.use(flash());

// Passport code 
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
     res.locals.error=req.flash("error");
     res.locals.currUser=req.user;
    next();
})
// app.get("/testListing", async(req,res) => {
// let sampleListing= new Listing({
//     title:"My New Villa",
//     description:"By the beach",
//     price:1200,
//     location:"Kanpur",
//     country:"India",
// });
// try{
// await sampleListing.save()
// console.log("Data save successfully:");
// }
// catch(err){
//     console.log(err);
// }

// console.log("Sample Was saved");
// res.send("Successful testing ");
// });


//  Demo users
app.get("/demouser",async (req,res)=>{
    let fakeUser=new User({
        email:"student@123.com",
        username:"Satyam_7880"
    
    });
   const registeredUser=await User.register(fakeUser,"Hello1234");
   res.send(registeredUser);
});

 app.use("/listings",listings);
app.use("/listings/:id/reviews",reviews);
app.use("/bookings", bookingRoutes);
app.use("/" ,user);

app.use((err,req,res,next)=>{
// res.send("SOMETHING IS WRONG BRO !");
console.log(err);
  res.status(500).send(err.message);

});

app.listen(8080,() => {
    console.log("Server is listening to port 8080");
});