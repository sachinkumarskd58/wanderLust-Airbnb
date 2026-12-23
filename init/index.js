
require("dotenv").config({ path: "../.env" });

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const dbUrl = process.env.ATLASDB_URL;

async function initDB() {
    try {
        await mongoose.connect(dbUrl);

        console.log("MongoDB Atlas connected successfully!");

        await Listing.deleteMany({});

        const listings = initData.data.map((obj) => ({
            ...obj,
            owner: "6b26248eb65eeda9d99e7d78"
        }));

        await Listing.insertMany(listings);

        console.log(`${listings.length} listings initialized successfully!`);

    } catch (err) {
        console.error("Initialization failed:", err);
    } finally {
        await mongoose.connection.close();
        console.log("Database connection closed.");
    }
}

initDB();
