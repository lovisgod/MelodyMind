import { useState } from "react";
import { MusicPlayer } from "../MusicPlayer";

export default function MusicPlayerExample() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  //todo: remove mock functionality
  const mockTrack = {
    id: "1",
    title: "Midnight Dreams",
    artist: "Luna Collective",
    album: "Ethereal Nights",
    duration: 204, // 3:24
    url: "https://example.com/track1",
    thumbnail: undefined // Will use placeholder
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    console.log('Play/Pause triggered');
  };

  const handleNext = () => {
    console.log('Next track triggered');
  };

  const handlePrevious = () => {
    console.log('Previous track triggered');
  };

  const handleToggleExpand = () => {
    setIsExpanded(!isExpanded);
    console.log('Player expand toggled');
  };

  return (
    <MusicPlayer
      currentTrack={mockTrack}
      isPlaying={isPlaying}
      onPlayPause={handlePlayPause}
      onNext={handleNext}
      onPrevious={handlePrevious}
      isExpanded={isExpanded}
      onToggleExpand={handleToggleExpand}
    />
  );
}