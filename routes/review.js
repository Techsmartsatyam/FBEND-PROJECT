const express = require("express");
const router= express.Router({mergeParams:true});
const {listingSchema,reviewSchema}= require("../schema.js");
const Review = require("../models/review.js");
const Listing=require("../models/listing.js");
const{validateReview } = require("../middleware.js");
const{IsoLoggedIn ,AuthorInfo} = require("../middleware.js");
const reviewController= require("../controller/review.js");


// reviews
// post Route
router.post("/",
    IsoLoggedIn,
    validateReview,
   reviewController.CreateReview);

// Delete Route
router.delete("/:reviewId",
    IsoLoggedIn,
    AuthorInfo,
    reviewController.DeleteReview);
module.exports = router