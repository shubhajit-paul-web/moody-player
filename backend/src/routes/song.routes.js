const express = require("express");
const multer = require("multer");
const uploadFile = require("../service/storage.service");
const songModel = require("../models/song.model");

const router = express.Router();
const upload = multer({
	storage: multer.memoryStorage(),
});

router.get("/", async (req, res) => {
	const {mood} = req.query;

	const songs = await songModel.find({
		mood: mood,
	});

	res.status(200).json({
		message: "Song fetched successfully",
		songs: songs,
	});
});

router.post("/", upload.single("audioFile"), async (req, res) => {
	const {title, artist, mood} = req.body;

	try {
		const audioFileData = await uploadFile(req.file);
		const uploadedSong = await songModel.create({
			title: title,
			artist: artist,
			mood: mood,
			audioFile: audioFileData?.url,
		});

		res.status(201).json({
			message: "Song created successfully",
			song: uploadedSong,
		});
	} catch (error) {
		res.status(501).json({
			error: error.message,
		});
	}
});

module.exports = router;
