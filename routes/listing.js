const express = require ('express');
const router= express.Router();
const {listingSchema}= require("../schema.js");
const Listing=require("../models/listing.js");
const { IsoLoggedIn,OwnerInfo } = require('../middleware.js');
const listingController= require("../controller/listing.js");
const multer  = require('multer');
const{storage}=require("../cloudConfig.js");
const upload = multer({ storage });

// Index Route
router.get("/", listingController.index);

// New Route
router.get("/new",IsoLoggedIn,listingController.renderNewform);
// Show route 
router.get("/:id",listingController.ShowListing);
// Create route
// router.post("/",upload.single("listing[image]"),(req,res)=>{
//     res.send(req.file);
// });
router.post("/", IsoLoggedIn,upload.single("listing[image]") ,listingController.CreateListing);
// Edit Route 
router.get("/:id/edit", IsoLoggedIn,OwnerInfo,listingController.EditListing);
// Update Route 
router.put("/:id", IsoLoggedIn,OwnerInfo,upload.single("listing[image]"),listingController.UpdateListing);
// Delete route
router.delete("/:id",IsoLoggedIn,OwnerInfo,listingController.DeleteListing);
module.exports = router;
