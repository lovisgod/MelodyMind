import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Pause, 
  MoreVertical, 
  Heart, 
  Download,
  Clock,
  Music
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import albumPlaceholder from "@assets/generated_images/Album_cover_placeholder_design_5cee805f.png";

interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  duration: number;
  url: string;
  thumbnail?: string;
  isLiked: boolean;
  isDownloaded: boolean;
  addedAt?: Date;
}

interface TrackListProps {
  tracks: Track[];
  currentTrackId?: string;
  isPlaying: boolean;
  onPlay: (trackId: string) => void;
  onPause: () => void;
  onToggleLike: (trackId: string) => void;
  onDownload: (trackId: string) => void;
  onRemove: (trackId: string) => void;
  showAlbumArt?: boolean;
  showAddedDate?: boolean;
  className?: string;
}

export function TrackList({
  tracks,
  currentTrackId,
  isPlaying,
  onPlay,
  onPause,
  onToggleLike,
  onDownload,
  onRemove,
  showAlbumArt = true,
  showAddedDate = false,
  className = ""
}: TrackListProps) {
  const [hoveredTrack, setHoveredTrack] = useState<string | null>(null);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = (trackId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentTrackId === trackId && isPlaying) {
      onPause();
    } else {
      onPlay(trackId);
    }
  };

  const handleMenuAction = (action: string, trackId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    switch (action) {
      case 'like':
        onToggleLike(trackId);
        break;
      case 'download':
        onDownload(trackId);
        break;
      case 'remove':
        onRemove(trackId);
        break;
    }
    console.log(`${action} action triggered for track:`, trackId);
  };

  if (tracks.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <Music className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>No tracks found</p>
      </div>
    );
  }

  return (
    <div className={`space-y-1 ${className}`}>
      {tracks.map((track, index) => {
        const isCurrentTrack = currentTrackId === track.id;
        const isCurrentlyPlaying = isCurrentTrack && isPlaying;
        const isHovered = hoveredTrack === track.id;

        return (
          <div
            key={track.id}
            className="group flex items-center gap-3 p-2 rounded-lg hover-elevate cursor-pointer"
            onMouseEnter={() => setHoveredTrack(track.id)}
            onMouseLeave={() => setHoveredTrack(null)}
            onClick={() => onPlay(track.id)}
            data-testid={`track-item-${track.id}`}
          >
            {/* Track Number / Play Button */}
            <div className="w-8 flex items-center justify-center">
              {isHovered || isCurrentTrack ? (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={(e) => handlePlayPause(track.id, e)}
                  data-testid={`button-play-track-${track.id}`}
                >
                  {isCurrentlyPlaying ? (
                    <Pause className="h-3 w-3" />
                  ) : (
                    <Play className="h-3 w-3" />
                  )}
                </Button>
              ) : (
                <span className="text-sm text-muted-foreground font-mono">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
              )}
            </div>

            {/* Album Art */}
            {showAlbumArt && (
              <div className="w-10 h-10 rounded-md overflow-hidden flex-shrink-0">
                <img
                  src={track.thumbnail || albumPlaceholder}
                  alt={track.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Track Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p 
                  className={`font-medium truncate ${
                    isCurrentTrack ? 'text-primary' : ''
                  }`}
                  title={track.title}
                  data-testid={`text-track-title-${track.id}`}
                >
                  {track.title}
                </p>
                
                {track.isDownloaded && (
                  <Badge variant="secondary" className="text-xs bg-green-500/10 text-green-600">
                    <Download className="h-3 w-3" />
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <span className="truncate" title={track.artist}>
                  {track.artist}
                </span>
                {track.album && (
                  <>
                    <span>•</span>
                    <span className="truncate" title={track.album}>
                      {track.album}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Added Date */}
            {showAddedDate && track.addedAt && (
              <div className="hidden md:block text-sm text-muted-foreground">
                {track.addedAt.toLocaleDateString()}
              </div>
            )}

            {/* Like Button */}
            <Button
              variant="ghost"
              size="icon"
              className={`h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity ${
                track.isLiked ? 'opacity-100 text-red-500' : ''
              }`}
              onClick={(e) => handleMenuAction('like', track.id, e)}
              data-testid={`button-like-track-${track.id}`}
            >
              <Heart className={`h-4 w-4 ${track.isLiked ? 'fill-current' : ''}`} />
            </Button>

            {/* Duration */}
            <div className="text-sm text-muted-foreground font-mono w-12 text-right">
              {formatDuration(track.duration)}
            </div>

            {/* Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => e.stopPropagation()}
                  data-testid={`button-menu-track-${track.id}`}
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={(e) => handleMenuAction('like', track.id, e)}>
                  <Heart className={`h-4 w-4 mr-2 ${track.isLiked ? 'fill-current text-red-500' : ''}`} />
                  {track.isLiked ? 'Unlike' : 'Like'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={(e) => handleMenuAction('download', track.id, e)}>
                  <Download className="h-4 w-4 mr-2" />
                  {track.isDownloaded ? 'Remove Download' : 'Download'}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={(e) => handleMenuAction('remove', track.id, e)}
                  className="text-destructive focus:text-destructive"
                >
                  Remove from playlist
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      })}
    </div>
  );
}