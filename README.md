# 🌍 WanderLust – Discover Your Perfect Stay

WanderLust is a full-stack travel and accommodation web application inspired by Airbnb. Users can explore property listings, view listing details and locations, create and manage listings, and leave reviews.

## ✨ Features

- **Explore Listings:** Browse available properties and destinations.
- **Listing Management:** Create, edit, and delete property listings.
- **User Authentication:** Sign up and log in to your account.
- **Reviews & Ratings:** Share feedback on listed properties.
- **Image Uploads:** Add images to property listings.
- **Map Integration:** View property locations on an interactive map.
- **Session Management:** Maintain user sessions.
- **Flash Messages & Validation:** Receive action feedback and validate submitted data.

## 📸 Screenshots & App Preview

### 🏡 Explore Listings
![WanderLust explore listings](screenshots/explore-listings.png)

### 🔎 Listing Details
![WanderLust listing details](screenshots/listing-details.png)

### ➕ Create a Listing
![WanderLust create listing](screenshots/create-listing.png)

### ✏️ Edit a Listing
![WanderLust edit listing](screenshots/edit-listing.png)

### ⭐ Reviews & Ratings
![WanderLust reviews](screenshots/reviews.png)

### 📍 Listing Location Map
![WanderLust listing location map](screenshots/listing-location-map.png)

### 📝 Sign Up
![WanderLust sign up](screenshots/sign-up.png)

### 🔐 Login
![WanderLust login](screenshots/login.png)

## 🛠️ Tech Stack

**Frontend**
- HTML5, CSS3, JavaScript
- EJS (Embedded JavaScript Templates)
- Bootstrap (if used in the current UI)

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Authentication, Uploads & Integrations**
- Passport.js and Passport Local Mongoose
- Express Session and Connect-Mongo
- Cloudinary and Multer
- Mapbox
- Joi
- Connect-Flash
- Dotenv

## 📂 Project Structure

```text
wanderLust-Airbnb/
├── controllers/       # Application business logic
├── init/              # Database initialization and sample data
├── models/            # Mongoose database models
├── public/            # Static assets (CSS, JavaScript, images)
├── routes/            # Express application routes
├── utils/             # Utility functions and custom errors
├── views/             # EJS templates
├── .gitignore
├── app.js             # Main application entry point
├── cloudConfig.js     # Cloudinary configuration
├── middleware.js      # Custom middleware
├── schema.js          # Validation schemas
├── package.json       # Project dependencies
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/sachinkumarskd58/wanderLust-Airbnb.git
cd wanderLust-Airbnb
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add the variables required by your application. For example:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_access_token
```

Use the exact variable names referenced in your source code. Never commit `.env` or expose credentials publicly.

### 4. Start the application

```bash
node app.js
```

Open [http://localhost:8080](http://localhost:8080) in your browser (if port 8080 is configured in `app.js`).

## 🗄️ Database

WanderLust uses MongoDB with Mongoose for data modeling. The application stores user, listing, and review data.

## 🚀 Future Improvements

- Add advanced search and filtering.
- Implement wishlist functionality.
- Add booking and reservation functionality.
- Integrate online payment processing.
- Add user profile customization.
- Add listing availability management.

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature-name`.
3. Commit your changes: `git commit -m "Add new feature"`.
4. Push the branch: `git push origin feature-name`.
5. Open a Pull Request.

## 👨‍💻 Author

**Sachin Kumar**

- GitHub: [@sachinkumarskd58](https://github.com/sachinkumarskd58)
- Repository: [WanderLust-Airbnb](https://github.com/sachinkumarskd58/wanderLust-Airbnb)

## 📄 License

Add the license that applies to this project. If you intend to use the ISC License, include an `ISC` license file in the repository.



