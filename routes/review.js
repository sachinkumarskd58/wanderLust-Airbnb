const express= require("express");
const router=express.Router( { mergeParams : true } );
const wrapAsync=require("../utils/wrapAsync.js");
let{ validateReview, isLoggedIn, isAuthor } =require("../middleware.js")

const reviewController=require("../controllers/review.js")

// Post review Route
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview)
);

// Delete review Route
router.delete("/:reviewId",isLoggedIn,isAuthor,wrapAsync(reviewController.destroyReview)
);


module.exports = router;