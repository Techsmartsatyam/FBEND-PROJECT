const Listing= require("../models/listing");
module.exports.index= async(req,res) => {
    const{search} = req.query;
    let allListing;
      if (search) {

        allListing = await Listing.find({
            $or: [
                { title: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } },
                { country: { $regex: search, $options: "i" } }
            ]
        });

    } 
    else{
    allListing = await Listing.find({});
    }
     
     res.render("./listings/index.ejs",{allListing});

};
module.exports.renderNewform=(req,res) => {
  
    res.render("./listings/new.ejs");

};
module.exports.ShowListing= async(req,res) => {
    let {id} = req.params;
    // console.log("Show Page id ",id);
     const listing = await Listing.findById(id)
     .populate({path:"reviews",populate:{
        path:"author",
     },
    })
     .populate("owner");
     console.log(listing.owner);
     if(!listing){
        req.flash("error","Listing Does not exist bro!!");
        res.redirect("/litings");
     }
     res.render("listings/show.ejs",{listing});
    //  console.log(listing);
};

module.exports.CreateListing = async (req, res, next) => {
    try {

        let url = req.file.path;
        let filename = req.file.filename;

        const Newlisting = new Listing(req.body.listing);

        // Full address
        const place = `${Newlisting.location}, ${Newlisting.country}`;

        // Geocoding API Call (Nominatim)
        const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(place)}&limit=1`,
            {
                headers: {
                    "User-Agent": "StayEase/1.0 (educational project)"
                }
            }
        );

        const data = await response.json();

        // DEBUG (optional)
        // console.log(data);

        if (!data || data.length === 0) {
            req.flash("error", "Location not found!");
            return res.redirect("/listings/new");
        }

        const lon = parseFloat(data[0].lon);
        const lat = parseFloat(data[0].lat);

        // geometry set
        Newlisting.geometry = {
            type: "Point",
            coordinates: [lon, lat]
        };

        // owner
        Newlisting.owner = req.user._id;

        // image
        Newlisting.image = {
            url,
            filename
        };

        await Newlisting.save();

        req.flash("success", "New listing created successfully!");
        res.redirect("/listings");

    } catch (err) {
        console.log("CreateListing Error:", err);
        next(err);
    }
};
module.exports.EditListing=async(req,res) => {
    let{id} = req.params;

    const listing = await Listing.findById(id);
     req.flash("success","listing  Edited successfully !!");
    res.render("./listings/edit.ejs",{listing});

};
module.exports.UpdateListing=async(req,res,next)=> {
    let{id} = req.params;
    // Middleware 
    //  let listing=await Listing.findById(id);
    //  if(!listing.owner.equals(res.locals.currUser._id)){
    //     req.flash("error","You don't have permission to edit :");
    //     return res.redirect(`/listings/${id}`);
    //  }
     const EditListing=await Listing.findByIdAndUpdate(id, {...req.body.listing});
     
   let url=req.file.path;
        let filename=req.file.filename;
       EditListing.image={url,filename}
       await EditListing.save();
      req.flash("success"," listing Updated  successfully !!");
     res.redirect(`/listings/${id}`);
};
module.exports.DeleteListing=async(req,res,next) => {
    let {id} = req.params;
    
     let deletedListing = await Listing.findByIdAndDelete(id);
     console.log(deletedListing);
      req.flash("success","Listing deleted  successfully !!");
     res.redirect("/listings");
};