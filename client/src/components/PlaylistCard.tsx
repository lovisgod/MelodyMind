import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Pause, 
  MoreVertical, 
  Music, 
  Clock,
  Download,
  Heart,
  Share
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import albumPlaceholder from "@assets/generated_images/Album_cover_placeholder_design_5cee805f.png";

interface Playlist {
  id: string;
  name: string;
  description?: string;
  trackCount: number;
  duration: number; // in seconds
  thumbnail?: string;
  aiGenerated: boolean;
  isLiked: boolean;
  isDownloaded: boolean;
  lastPlayed?: Date;
}

interface PlaylistCardProps {
  playlist: Playlist;
  isPlaying?: boolean;
  onPlay: (playlistId: string) => void;
  onPause: () => void;
  onToggleLike: (playlistId: string) => void;
  onDownload: (playlistId: string) => void;
  onShare: (playlistId: string) => void;
  onDelete: (playlistId: string) => void;
  onClick?: (playlistId: string) => void;
  className?: string;
}

export function PlaylistCard({
  playlist,
  isPlaying = false,
  onPlay,
  onPause,
  onToggleLike,
  onDownload,
  onShare,
  onDelete,
  onClick,
  className = ""
}: PlaylistCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const handlePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      onPause();
    } else {
      onPlay(playlist.id);
    }
  };

  const handleCardClick = () => {
    if (onClick) {
      onClick(playlist.id);
    }
  };

  const handleMenuAction = (action: string, e: React.MouseEvent) => {
    e.stopPropagation();
    switch (action) {
      case 'like':
        onToggleLike(playlist.id);
        break;
      case 'download':
        onDownload(playlist.id);
        break;
      case 'share':
        onShare(playlist.id);
        break;
      case 'delete':
        onDelete(playlist.id);
        break;
    }
    console.log(`${action} action triggered for playlist:`, playlist.id);
  };

  return (
    <Card 
      className={`group cursor-pointer hover-elevate transition-all duration-200 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      data-testid={`card-playlist-${playlist.id}`}
    >
      <CardContent className="p-4">
        <div className="relative mb-4">
          {/* Thumbnail */}
          <div className="aspect-square rounded-lg overflow-hidden bg-muted relative">
            <img
              src={playlist.thumbnail || albumPlaceholder}
              alt={playlist.name}
              className="w-full h-full object-cover"
            />
            
            {/* Play Button Overlay */}
            <div 
              className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-200 ${
                isHovered || isPlaying ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Button
                size="icon"
                onClick={handlePlayPause}
                className="h-12 w-12 rounded-full shadow-lg"
                data-testid={`button-play-playlist-${playlist.id}`}
              >
                {isPlaying ? (
                  <Pause className="h-6 w-6" />
                ) : (
                  <Play className="h-6 w-6 ml-1" />
                )}
              </Button>
            </div>

            {/* Badges */}
            <div className="absolute top-2 left-2 flex gap-1">
              {playlist.aiGenerated && (
                <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                  AI
                </Badge>
              )}
              {playlist.isDownloaded && (
                <Badge variant="secondary" className="text-xs bg-green-500/10 text-green-600">
                  <Download className="h-3 w-3 mr-1" />
                  Offline
                </Badge>
              )}
            </div>

            {/* Menu */}
            <div className="absolute top-2 right-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={`h-8 w-8 bg-black/20 hover:bg-black/40 transition-opacity duration-200 ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                    data-testid={`button-menu-playlist-${playlist.id}`}
                  >
                    <MoreVertical className="h-4 w-4 text-white" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={(e) => handleMenuAction('like', e)}>
                    <Heart className={`h-4 w-4 mr-2 ${playlist.isLiked ? 'fill-current text-red-500' : ''}`} />
                    {playlist.isLiked ? 'Unlike' : 'Like'}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={(e) => handleMenuAction('download', e)}>
                    <Download className="h-4 w-4 mr-2" />
                    {playlist.isDownloaded ? 'Remove Download' : 'Download'}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={(e) => handleMenuAction('share', e)}>
                    <Share className="h-4 w-4 mr-2" />
                    Share
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={(e) => handleMenuAction('delete', e)}
                    className="text-destructive focus:text-destructive"
                  >
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-1">
          <h3 
            className="font-semibold truncate" 
            title={playlist.name}
            data-testid={`text-playlist-name-${playlist.id}`}
          >
            {playlist.name}
          </h3>
          
          {playlist.description && (
            <p 
              className="text-sm text-muted-foreground line-clamp-2" 
              title={playlist.description}
            >
              {playlist.description}
            </p>
          )}
          
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Music className="h-3 w-3" />
              {playlist.trackCount} tracks
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatDuration(playlist.duration)}
            </span>
          </div>

          {playlist.lastPlayed && (
            <p className="text-xs text-muted-foreground">
              Last played {playlist.lastPlayed.toLocaleDateString()}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}