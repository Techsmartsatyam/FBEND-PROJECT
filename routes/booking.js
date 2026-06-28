const express = require("express");
const router = express.Router();
const Booking = require("../models/booking");
const Listing = require("../models/listing");
const { IsoLoggedIn,OwnerInfo } = require('../middleware.js');

// CREATE BOOKING
router.post("/:id",IsoLoggedIn, async (req, res) => {
    try {

        const listing = await Listing.findById(req.params.id);

        const { checkIn, checkOut } = req.body;

        // days calculate
        const days = Math.ceil(
            (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
        );

        if (days <= 0) {
            req.flash("error", "Invalid dates selected!");
            return res.redirect(`/listings/${listing._id}`);
        }

        // price calculate
        const totalPrice = days * listing.price;

        // booking create
        const booking = new Booking({
            listing: listing._id,
            user: req.user._id,
            checkIn,
            checkOut,
            totalPrice
        });

        await booking.save();

        req.flash("success", "Booking created! Proceed to payment.");
        res.redirect(`/listings/${listing._id}`);

    } catch (err) {
        console.log(err);
        req.flash("error", "Something went wrong!");
        res.redirect("/");
    }
});

module.exports = router;