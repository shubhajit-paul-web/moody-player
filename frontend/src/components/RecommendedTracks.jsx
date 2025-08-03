import Song from "./Song"

const RecommendedTracks = ({songs}) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-zinc-800 mb-5">Recommended Tracks</h2>
      <div className="flex flex-col gap-3">
        {songs.length ? songs.map((song) => {
          return <Song key={song._id} songInfo={song} />
        }) : <p>No tracks available...</p>}
      </div>
    </div>
  )
}

export default RecommendedTracks