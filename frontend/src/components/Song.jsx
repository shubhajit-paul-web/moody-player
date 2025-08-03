import {Pause, Play} from "lucide-react";
import {useRef, useState} from "react";

const Song = ({songInfo}) => {
	const [isSongPlaying, setIsSongPlaying] = useState(false);
	const audioRef = useRef(null);

	function playPauseHandler() {
		if (isSongPlaying) {
			audioRef.current.pause();
		} else {
			audioRef.current.play();
		}
		
		setIsSongPlaying(!isSongPlaying);
	}
	

	return (
		<div className="flex justify-between items-center">
			<div>
				<audio src={songInfo?.audioFile} ref={audioRef} />
				<p className="text-lg font-medium text-zinc-800/95">{songInfo?.title}</p>
				<p className="text-sm text-zinc-500">{songInfo?.artist}</p>
			</div>
			<button onClick={playPauseHandler} className="text-sm font-medium rounded-md cursor-pointer">
				{isSongPlaying ? <Pause /> : <Play />}
			</button>
		</div>
	);
};

export default Song;
