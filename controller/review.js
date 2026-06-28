const Review= require("../models/review");
const Listing= require("../models/listing");
module.exports.CreateReview= async(req,res,next) => {
// console.log("Review hit");
// res.send("Hit");
try{
    console.log("Review Route Hit :");
    console.log(req.body);
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
     newReview.author=req.user._id;
    console.log(newReview);
    listing.reviews.push(newReview._id);
    await newReview.save();
    await listing.save();
 req.flash("success","New review added successfully !!");
    res.redirect(`/listings/${req.params.id}`);
}
catch(err){
    next(err);
}
};
module.exports.DeleteReview= async(req,res,next)=>{
    try{
let{id,reviewId} = req.params;
await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
 await Review.findById(reviewId)
  req.flash("success","Review deleted  successfully !!");
 res.redirect(`/listings/${id}`);
    }
    catch(err){
        next();
    }
};