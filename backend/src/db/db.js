const mongoose = require("mongoose");
require("dotenv").config();

function connectToDB() {
	mongoose
		.connect(process.env.MONGODB_URI)
		.then(() => console.log("Connected to MongoDB"))
		.catch((err) => console.log("MongoDB Connection error:", err));
}

module.exports = connectToDB;
