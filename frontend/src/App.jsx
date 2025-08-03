import {useState} from "react";
import FacialExpression from "./components/FacialExpression";
import Header from "./components/Header";
import RecommendedTracks from "./components/RecommendedTracks";

const App = () => {
	const [songs, setSong] = useState([]);

  // console.log(songs);

	return (
		<div>
			<Header />
			<div className="w-3/5 m-auto pb-10">
				<FacialExpression setSongHandler={(data) => setSong(data)} />
				<RecommendedTracks songs={songs} />
			</div>
		</div>
	);
};

export default App;
