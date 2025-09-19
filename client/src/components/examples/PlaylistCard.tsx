import { PlaylistCard } from "../PlaylistCard";

export default function PlaylistCardExample() {
  //todo: remove mock functionality
  const mockPlaylist = {
    id: "1",
    name: "Midnight Vibes",
    description: "AI-curated chill electronic tracks perfect for late night coding sessions",
    trackCount: 24,
    duration: 4320, // 1h 12m
    aiGenerated: true,
    isLiked: true,
    isDownloaded: false,
    lastPlayed: new Date(Date.now() - 86400000) // Yesterday
  };

  const handlePlay = (playlistId: string) => {
    console.log('Playing playlist:', playlistId);
  };

  const handlePause = () => {
    console.log('Pausing playlist');
  };

  const handleToggleLike = (playlistId: string) => {
    console.log('Toggling like for playlist:', playlistId);
  };

  const handleDownload = (playlistId: string) => {
    console.log('Downloading playlist:', playlistId);
  };

  const handleShare = (playlistId: string) => {
    console.log('Sharing playlist:', playlistId);
  };

  const handleDelete = (playlistId: string) => {
    console.log('Deleting playlist:', playlistId);
  };

  const handleClick = (playlistId: string) => {
    console.log('Playlist clicked:', playlistId);
  };

  return (
    <div className="w-64">
      <PlaylistCard
        playlist={mockPlaylist}
        isPlaying={false}
        onPlay={handlePlay}
        onPause={handlePause}
        onToggleLike={handleToggleLike}
        onDownload={handleDownload}
        onShare={handleShare}
        onDelete={handleDelete}
        onClick={handleClick}
      />
    </div>
  );
}