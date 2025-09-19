import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Maximize2,
  Minimize2,
  Heart,
  Shuffle,
  Repeat
} from "lucide-react";
import albumPlaceholder from "@assets/generated_images/Album_cover_placeholder_design_5cee805f.png";

interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  duration: number;
  url: string;
  thumbnail?: string;
}

interface MusicPlayerProps {
  currentTrack?: Track;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
  className?: string;
}

export function MusicPlayer({
  currentTrack,
  isPlaying,
  onPlayPause,
  onNext,
  onPrevious,
  isExpanded,
  onToggleExpand,
  className = ""
}: MusicPlayerProps) {
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(75);
  const [isMuted, setIsMuted] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [shuffleEnabled, setShuffleEnabled] = useState(false);
  const [repeatMode, setRepeatMode] = useState<'off' | 'all' | 'one'>('off');

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = (value: number[]) => {
    setCurrentTime(value[0]);
    console.log('Seeking to:', value[0]);
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0]);
    setIsMuted(value[0] === 0);
    console.log('Volume changed to:', value[0]);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    console.log('Mute toggled:', !isMuted);
  };

  const toggleLike = () => {
    setIsLiked(!isLiked);
    console.log('Like toggled:', !isLiked);
  };

  const toggleShuffle = () => {
    setShuffleEnabled(!shuffleEnabled);
    console.log('Shuffle toggled:', !shuffleEnabled);
  };

  const toggleRepeat = () => {
    const modes: ('off' | 'all' | 'one')[] = ['off', 'all', 'one'];
    const currentIndex = modes.indexOf(repeatMode);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setRepeatMode(nextMode);
    console.log('Repeat mode changed to:', nextMode);
  };

  if (!currentTrack) return null;

  if (isExpanded) {
    return (
      <div className={`fixed inset-0 bg-background z-50 flex flex-col ${className}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleExpand}
            data-testid="button-minimize-player"
          >
            <Minimize2 className="h-5 w-5" />
          </Button>
          <div className="text-center">
            <h3 className="font-medium text-sm">Now Playing</h3>
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Album Art */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-80 h-80 rounded-lg overflow-hidden shadow-2xl">
            <img
              src={currentTrack.thumbnail || albumPlaceholder}
              alt={currentTrack.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Track Info */}
        <div className="px-8 pb-6 text-center">
          <h1 className="text-2xl font-bold mb-2" data-testid="text-track-title">
            {currentTrack.title}
          </h1>
          <p className="text-muted-foreground text-lg" data-testid="text-track-artist">
            {currentTrack.artist}
          </p>
          {currentTrack.album && (
            <p className="text-muted-foreground text-sm mt-1">
              {currentTrack.album}
            </p>
          )}
        </div>

        {/* Progress */}
        <div className="px-8 pb-4">
          <Slider
            value={[currentTime]}
            onValueChange={handleSeek}
            max={currentTrack.duration}
            step={1}
            className="mb-2"
            data-testid="slider-progress"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(currentTrack.duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="px-8 pb-8">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleShuffle}
              className={shuffleEnabled ? "text-primary" : ""}
              data-testid="button-shuffle"
            >
              <Shuffle className="h-5 w-5" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={onPrevious}
              data-testid="button-previous"
            >
              <SkipBack className="h-6 w-6" />
            </Button>
            
            <Button
              size="icon"
              onClick={onPlayPause}
              className="h-14 w-14"
              data-testid="button-play-pause"
            >
              {isPlaying ? (
                <Pause className="h-8 w-8" />
              ) : (
                <Play className="h-8 w-8 ml-1" />
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={onNext}
              data-testid="button-next"
            >
              <SkipForward className="h-6 w-6" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleRepeat}
              className={repeatMode !== 'off' ? "text-primary" : ""}
              data-testid="button-repeat"
            >
              <Repeat className="h-5 w-5" />
            </Button>
          </div>

          {/* Secondary Controls */}
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleLike}
              className={isLiked ? "text-red-500" : ""}
              data-testid="button-like"
            >
              <Heart className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
            </Button>

            <div className="flex items-center gap-2 min-w-32">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMute}
                data-testid="button-mute"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </Button>
              <Slider
                value={[isMuted ? 0 : volume]}
                onValueChange={handleVolumeChange}
                max={100}
                step={1}
                className="flex-1"
                data-testid="slider-volume"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mini player
  return (
    <Card className={`fixed bottom-0 left-0 right-0 z-40 border-t bg-card/95 backdrop-blur ${className}`}>
      <div className="flex items-center gap-4 p-4">
        {/* Track Info */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0">
            <img
              src={currentTrack.thumbnail || albumPlaceholder}
              alt={currentTrack.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-sm truncate" data-testid="text-mini-track-title">
              {currentTrack.title}
            </p>
            <p className="text-muted-foreground text-xs truncate" data-testid="text-mini-track-artist">
              {currentTrack.artist}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onPrevious}
            className="h-8 w-8"
            data-testid="button-mini-previous"
          >
            <SkipBack className="h-4 w-4" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onPlayPause}
            className="h-10 w-10"
            data-testid="button-mini-play-pause"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5" />
            ) : (
              <Play className="h-5 w-5 ml-0.5" />
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onNext}
            className="h-8 w-8"
            data-testid="button-mini-next"
          >
            <SkipForward className="h-4 w-4" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleExpand}
            className="h-8 w-8"
            data-testid="button-expand-player"
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      {/* Progress bar */}
      <div className="px-4 pb-2">
        <Slider
          value={[currentTime]}
          onValueChange={handleSeek}
          max={currentTrack.duration}
          step={1}
          className="h-1"
          data-testid="slider-mini-progress"
        />
      </div>
    </Card>
  );
}