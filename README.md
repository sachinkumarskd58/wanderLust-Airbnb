::: {align="center"}
# 🏡 WanderLust

### Discover stays. Explore places. Share experiences.

A full-stack accommodation listing platform inspired by Airbnb, built
with **Node.js, Express, MongoDB, and EJS**.

[![Live
Demo](https://img.shields.io/badge/Live%20Demo-WanderLust-e63946?style=for-the-badge)](https://wanderlust-vm1y.onrender.com/listings)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
:::

------------------------------------------------------------------------

## 📌 About the Project

**WanderLust** is a full-stack web application where users can explore
accommodation listings, view property details, create and manage their
own listings, and share reviews.

The application includes user authentication, image uploads, interactive
maps, category-based browsing, and a responsive interface.

🔗 **Live Website:** https://wanderlust-vm1y.onrender.com/listings

------------------------------------------------------------------------

## 📸 Screenshots

### 1. Explore Listings

Browse available stays and explore different categories.

![WanderLust Listings Page](screenshots/listings.png)

### 2. Listing Details

View property photos, descriptions, pricing, location, and listing
actions.

![WanderLust Listing Details](screenshots/listing-details.png)

### 3. Create a Listing

Authenticated users can add a new property by entering its details and
uploading an image.

![Create a Listing](screenshots/create-listing.png)

### 4. Interactive Map

Explore the property's location using the integrated map.

![Listing Location Map](screenshots/map-location.png)

### 5. Reviews

Users can submit ratings and comments and view reviews on a listing.

![Listing Reviews](screenshots/reviews.png)

### 6. User Login

Existing users can securely log in to their accounts.

![WanderLust Login](screenshots/login.png)

### 7. User Signup

New users can create an account to access platform features.

![WanderLust Signup](screenshots/signup.png)

### 8. Edit a Listing

Users can edit their existing listings, update
the title, description, price, location, and image.

![Edit Listing Page](screenshots/edit-listing.png)

------------------------------------------------------------------------

## ✨ Features

-   **Browse Listings:** Explore accommodation listings with images,
    descriptions, prices, and locations.
-   **Category Filters:** Browse stays by categories such as trending,
    rooms, camping, mountains, castles, beaches, and more.
-   **Listing Management:** Create, edit, and delete listings.
-   **User Authentication:** Signup and login using Passport Local
    Strategy.
-   **Reviews & Ratings:** Add reviews and ratings to listings.
-   **Image Uploads:** Store listing images using Cloudinary.
-   **Interactive Maps:** Display listing locations with Mapbox.
-   **Flash Messages:** Show success and error notifications.
-   **Tax Display:** Option to display prices including taxes.

------------------------------------------------------------------------

## 🛠️ Tech Stack

  -----------------------------------------------------------------------
  Area                                Technologies
  ----------------------------------- -----------------------------------
  Frontend                            HTML, CSS, JavaScript, Bootstrap,
                                      EJS

  Backend                             Node.js, Express.js

  Database                            MongoDB, Mongoose

  Authentication                      Passport.js, passport-local,
                                      passport-local-mongoose

  Templates                           EJS, ejs-mate

  Image Storage                       Cloudinary

  Maps                                Mapbox

  Validation                          Joi

  Sessions                            express-session, connect-mongo

  Notifications                       connect-flash
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 📂 Project Structure

``` text
WanderLust/
├── controllers/
├── init/
├── models/
├── public/
│   ├── css/
│   └── js/
├── routes/
├── utils/
├── views/
│   ├── includes/
│   ├── layouts/
│   └── listings/
├── screenshots/
├── app.js
├── middleware.js
├── schema.js
├── package.json
└── README.md
```

*The structure above represents the main application areas; your local
project may contain additional files.*

------------------------------------------------------------------------

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

``` bash
git clone <your-repository-url>
cd WanderLust
```

### 2. Install Dependencies

``` bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory and add the required
configuration:

``` env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
MONGO_SESSION_SECRET=your_mongo_session_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_token
```

Replace the placeholder values with your own credentials. **Never commit
your `.env` file or expose API secrets publicly.**

### 4. Start the Application

``` bash
node app.js
```

Open your browser and visit:

``` text
http://localhost:8080/listings
```

------------------------------------------------------------------------

## 🔐 Security Notes

-   Keep database credentials and API keys in environment variables.
-   Do not upload `.env` to GitHub.
-   Use a strong session secret.
-   Keep dependencies updated.

------------------------------------------------------------------------

## 🚀 Future Improvements

-   [ ] Search and advanced filtering
-   [ ] Booking and reservation workflow
-   [ ] User profile and account management
-   [ ] Improved mobile responsiveness
-   [ ] More detailed listing filters

------------------------------------------------------------------------

## 🌐 Live Demo

Try the deployed application:

**https://wanderlust-vm1y.onrender.com/listings**

------------------------------------------------------------------------

## 👨‍💻 Author

**Your Name**

If you like this project, consider giving the repository a ⭐ on GitHub.

::: {align="center"}
### Made with ❤️ using Node.js, Express & MongoDB
:::
