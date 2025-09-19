import { TrackList } from "../TrackList";

export default function TrackListExample() {
  //todo: remove mock functionality
  const mockTracks = [
    {
      id: "1",
      title: "Midnight Dreams",
      artist: "Luna Collective",
      album: "Ethereal Nights",
      duration: 204,
      url: "https://example.com/track1",
      isLiked: true,
      isDownloaded: true,
      addedAt: new Date(Date.now() - 86400000) // Yesterday
    },
    {
      id: "2", 
      title: "Electric Pulse",
      artist: "Synthwave Studios",
      album: "Neon Horizons",
      duration: 187,
      url: "https://example.com/track2",
      isLiked: false,
      isDownloaded: false,
      addedAt: new Date(Date.now() - 172800000) // 2 days ago
    },
    {
      id: "3",
      title: "Cosmic Journey",
      artist: "Space Echoes",
      duration: 245,
      url: "https://example.com/track3",
      isLiked: true,
      isDownloaded: true,
      addedAt: new Date(Date.now() - 259200000) // 3 days ago
    }
  ];

  const handlePlay = (trackId: string) => {
    console.log('Playing track:', trackId);
  };

  const handlePause = () => {
    console.log('Pausing track');
  };

  const handleToggleLike = (trackId: string) => {
    console.log('Toggling like for track:', trackId);
  };

  const handleDownload = (trackId: string) => {
    console.log('Downloading track:', trackId);
  };

  const handleRemove = (trackId: string) => {
    console.log('Removing track:', trackId);
  };

  return (
    <div className="max-w-2xl">
      <TrackList
        tracks={mockTracks}
        currentTrackId="1"
        isPlaying={true}
        onPlay={handlePlay}
        onPause={handlePause}
        onToggleLike={handleToggleLike}
        onDownload={handleDownload}
        onRemove={handleRemove}
        showAddedDate={true}
      />
    </div>
  );
}