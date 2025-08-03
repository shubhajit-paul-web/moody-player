import {useEffect, useRef, useState} from "react";
import * as faceapi from "face-api.js";
import {ScanFace} from "lucide-react";
import axios from "axios";

const FacialExpression = ({setSongHandler}) => {
	// const [isListeningStarted, setListeningStarted] = useState(false);
	const videoRef = useRef();
	const canvasRef = useRef();
	const [userMood, setUserMood] = useState(null);

	useEffect(() => {
		console.log("useEffect triggered for userMood:", userMood);
		
		if (userMood) {
			axios.get(`http://localhost:3000/songs?mood=${userMood}`)
				.then((response) => {
					if (response.status === 200) {
						setSongHandler(response.data?.songs);
					}
				})
				.catch((err) => console.error("Fetch song error:", err));
		}
	}, [userMood]);
	

	const loadModels = async () => {
		const MODEL_URL = "/models";
		await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
		await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
	};

	const startVideo = () => {
		navigator.mediaDevices
			.getUserMedia({video: true})
			.then((stream) => {
				videoRef.current.srcObject = stream;
			})
			.catch((err) => console.error("Error accessing webcam: ", err));
	};

	const handleVideoPlay = () => {
		(async () => {
			const detections = await faceapi.detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions();
			const canvas = canvasRef.current;
			const displaySize = {
				width: videoRef.current.videoWidth,
				height: videoRef.current.videoHeight,
			};
			faceapi.matchDimensions(canvas, displaySize);
			faceapi.resizeResults(detections, displaySize);
			canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);

			let expressionsObj = detections[0]?.expressions;

			if (typeof expressionsObj === "object") {
				const dominantEmotion = Object.keys(expressionsObj).reduce((currentMax, currentKey) => (expressionsObj[currentMax] > expressionsObj[currentKey] ? currentMax : currentKey));
				
				setUserMood(dominantEmotion);
			}
		})();
	};

	loadModels().then(startVideo);
	// videoRef.current && videoRef.current.addEventListener("play", handleVideoPlay);

	return (
		<div className="my-10">
			<h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
				<div className="w-fit relative">
					<div className="w-3.5 h-3.5 bg-green-500/50 rounded-full animate-ping"></div>
					<div className="absolute top-[50%] left-[50%] -translate-[50%] w-2.5 h-2.5 bg-green-400 rounded-full"></div>
				</div>
				Live Mood Detection
			</h2>
			<div className="flex gap-10">
				{/* camera */}
				<div className="relative w-1/2 aspect-[3/2] rounded-xl bg-zinc-200 place-content-center">
					<video ref={videoRef} autoPlay muted className={`w-full ${"aspect-[3/2]"} rounded-xl object-cover`} />
					<canvas ref={canvasRef} className="absolute top-0 left-0 w-full aspect-[3/2] rounded-xl" />
				</div>
				<div className="w-1/2 pr-4">
					<h3 className="text-2xl font-bold mb-2">Live Mood Detection</h3>
					<p className="text-lg text-zinc-500">Your current mood is being analyzed in realtime. Enjoy music tailored to your feelings.</p>
					<button onClick={handleVideoPlay} className={`text-base font-medium text-zinc-50 py-3 px-5 rounded-xl mt-9 cursor-pointer flex items-center gap-2 transition-all duration-200 bg-purple-700 hover:bg-purple-800`}>
						<ScanFace size="1.1rem" /> Detect Face
					</button>
				</div>
			</div>
		</div>
	);
};

export default FacialExpression;
