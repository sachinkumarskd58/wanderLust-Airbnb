const Listing=require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index= async (req,res)=>{
    const search = req.query.search?.trim();
    let allListings;

    if (search) {
        const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const searchPattern = new RegExp(escapedSearch, "i");
        allListings = await Listing.find({
            $or: [
                { location: searchPattern },
                { country: searchPattern }
            ]
        });
    } else {
        allListings = await Listing.find({});
    }

    res.render("./listings/index.ejs", {
        allListings,
        searchTerm: search || ""
    });
};

module.exports.renderNewForm=  (req,res)=>{
    res.render("./listings/new.ejs");
};
module.exports.showListing = async (req, res) => {
    const { _id } = req.params;

    const listing = await Listing.findById(_id)
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        })
        .populate("owner");

    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }

    return res.render("./listings/show.ejs", { listing });
};


module.exports.createListing= async (req,res,next)=>{
  let response=await geocodingClient
  .forwardGeocode({
  query: req.body.listing.location,
  limit: 1
  })
  .send();

    let url=req.file.path;
    let filename=req.file.filename;
    const newListing =await new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image={ url, filename };
    newListing.geometry= response.body.features[0].geometry;
    await newListing.save();
    req.flash("success","New Listing Created!");
    res.redirect("/listings");
};

module.exports.renderEditForm= async(req,res)=>{
    const {_id}=req.params;
    const listing=await Listing.findById(_id);
    if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    let originalImageUrl=listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/h_200,w_250")
    res.render("./listings/edit.ejs",{ listing, originalImageUrl });
};

module.exports.updateListing= async(req,res)=>{
    const {_id}=req.params;
    let listing= await Listing.findByIdAndUpdate(_id, { ...req.body.listing });
    if(typeof req.file !== "undefined"){
    let url=req.file.path;
    let filename=req.file.filename;
    listing.image={ url, filename};
    await listing.save()
    }
    req.flash("success","Listing Updated!");
    res.redirect(`/listings/${_id}`); 
};

module.exports.destroyListing= async(req,res)=>{
    const {_id}=req.params;
    await Listing.findByIdAndDelete(_id);
    req.flash("success","Listing Deleted!");
    res.redirect("/listings");
};