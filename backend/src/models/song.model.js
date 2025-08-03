const mongoose = require("mongoose");

const songSchema = new mongoose.Schema({
	title: String,
	artist: String,
	mood: String,
	audioFile: String,
});

const songModel = mongoose.model("Song", songSchema);
module.exports = songModel;