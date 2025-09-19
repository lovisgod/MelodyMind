import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { SearchBar } from "@/components/SearchBar";
import { PlaylistCard } from "@/components/PlaylistCard";
import { AIChat } from "@/components/AIChat";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Bot, 
  TrendingUp, 
  Heart, 
  Clock, 
  Sparkles,
  Music,
  Download
} from "lucide-react";

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [playingPlaylist, setPlayingPlaylist] = useState<string | null>(null);

  //todo: remove mock functionality
  const featuredPlaylists = [
    {
      id: "1",
      name: "Chill Vibes",
      description: "AI-curated relaxing tracks perfect for focus and productivity",
      trackCount: 32,
      duration: 7200, // 2 hours
      aiGenerated: true,
      isLiked: true,
      isDownloaded: false,
      lastPlayed: new Date(Date.now() - 86400000)
    },
    {
      id: "2",
      name: "Energetic Workout",
      description: "High-energy beats to power through your fitness routine",
      trackCount: 28,
      duration: 5400, // 1.5 hours
      aiGenerated: true,
      isLiked: false,
      isDownloaded: true,
      lastPlayed: new Date(Date.now() - 172800000)
    },
    {
      id: "3",
      name: "Indie Discoveries",
      description: "Hidden gems and emerging artists in the indie scene",
      trackCount: 45,
      duration: 9600, // 2.67 hours
      aiGenerated: true,
      isLiked: true,
      isDownloaded: false,
      lastPlayed: new Date(Date.now() - 259200000)
    },
    {
      id: "4",
      name: "Nostalgic 90s",
      description: "The best hits that defined a generation",
      trackCount: 50,
      duration: 10800, // 3 hours
      aiGenerated: false,
      isLiked: false,
      isDownloaded: true,
      lastPlayed: new Date(Date.now() - 345600000)
    }
  ];

  const recentPlaylists = featuredPlaylists.slice(0, 2);
  const trendingGenres = ["Lo-fi Hip Hop", "Synthwave", "Indie Folk", "Future Bass", "Dark Ambient"];
  const moodSuggestions = ["Happy", "Relaxed", "Energetic", "Melancholic", "Focused"];

  const handleGetStarted = () => {
    setIsChatOpen(true);
    console.log('Getting started - opening AI chat');
  };

  const handleExplore = () => {
    console.log('Exploring music section');
    // Scroll to featured section
    document.getElementById('featured-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearch = (query: string) => {
    console.log('Search initiated:', query);
  };

  const handleVoiceSearch = () => {
    console.log('Voice search triggered');
  };

  const handleResultSelect = (result: any) => {
    console.log('Search result selected:', result);
  };

  const handleCreatePlaylist = (query: string) => {
    console.log('AI creating playlist for:', query);
  };

  const handlePlayPlaylist = (playlistId: string) => {
    setPlayingPlaylist(playlistId);
    console.log('Playing playlist:', playlistId);
  };

  const handlePausePlaylist = () => {
    setPlayingPlaylist(null);
    console.log('Pausing playlist');
  };

  const handlePlaylistAction = (action: string, playlistId: string) => {
    console.log(`${action} action for playlist:`, playlistId);
  };

  const handleMoodClick = (mood: string) => {
    setIsChatOpen(true);
    console.log('Mood selected:', mood);
  };

  const handleGenreClick = (genre: string) => {
    console.log('Genre selected:', genre);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection 
        onGetStarted={handleGetStarted}
        onExplore={handleExplore}
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* Search Section */}
        <section className="text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
            What's your vibe today?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Search for specific songs, artists, or let our AI understand your mood and create the perfect playlist
          </p>
          <div className="max-w-2xl mx-auto">
            <SearchBar
              onSearch={handleSearch}
              onVoiceSearch={handleVoiceSearch}
              onResultSelect={handleResultSelect}
            />
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold mb-2">Quick Discovery</h3>
            <p className="text-muted-foreground">Jump start your music journey</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* AI Chat Card */}
            <Card className="hover-elevate cursor-pointer" onClick={() => setIsChatOpen(true)}>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Chat with AI Curator</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Describe your mood, activity, or favorite songs and get instant playlist recommendations
                </p>
                <Button data-testid="button-open-ai-chat">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Start Curating
                </Button>
              </CardContent>
            </Card>

            {/* Mood-based Discovery */}
            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-6 w-6 text-secondary-foreground" />
                </div>
                <h4 className="font-semibold mb-4 text-center">Discover by Mood</h4>
                <div className="flex flex-wrap gap-2 justify-center">
                  {moodSuggestions.map((mood) => (
                    <Badge
                      key={mood}
                      variant="secondary"
                      className="cursor-pointer hover-elevate"
                      onClick={() => handleMoodClick(mood)}
                      data-testid={`mood-${mood.toLowerCase()}`}
                    >
                      {mood}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Recently Played */}
        {recentPlaylists.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-6">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <h3 className="text-xl font-semibold">Recently Played</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentPlaylists.map((playlist) => (
                <PlaylistCard
                  key={playlist.id}
                  playlist={playlist}
                  isPlaying={playingPlaylist === playlist.id}
                  onPlay={handlePlayPlaylist}
                  onPause={handlePausePlaylist}
                  onToggleLike={(id) => handlePlaylistAction('like', id)}
                  onDownload={(id) => handlePlaylistAction('download', id)}
                  onShare={(id) => handlePlaylistAction('share', id)}
                  onDelete={(id) => handlePlaylistAction('delete', id)}
                  onClick={(id) => console.log('Navigate to playlist:', id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Featured Playlists */}
        <section id="featured-section">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h3 className="text-xl font-semibold">Featured AI Playlists</h3>
            <Badge variant="secondary" className="ml-2">
              <Bot className="h-3 w-3 mr-1" />
              AI Curated
            </Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPlaylists.map((playlist) => (
              <PlaylistCard
                key={playlist.id}
                playlist={playlist}
                isPlaying={playingPlaylist === playlist.id}
                onPlay={handlePlayPlaylist}
                onPause={handlePausePlaylist}
                onToggleLike={(id) => handlePlaylistAction('like', id)}
                onDownload={(id) => handlePlaylistAction('download', id)}
                onShare={(id) => handlePlaylistAction('share', id)}
                onDelete={(id) => handlePlaylistAction('delete', id)}
                onClick={(id) => console.log('Navigate to playlist:', id)}
              />
            ))}
          </div>
        </section>

        {/* Trending Genres */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Music className="h-5 w-5 text-muted-foreground" />
            <h3 className="text-xl font-semibold">Trending Genres</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {trendingGenres.map((genre) => (
              <Card 
                key={genre} 
                className="hover-elevate cursor-pointer"
                onClick={() => handleGenreClick(genre)}
              >
                <CardContent className="p-4">
                  <p className="font-medium">{genre}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="text-center py-12 border-t">
          <h3 className="text-2xl font-semibold mb-8">Powered by AI, Loved by Users</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">AI Availability</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">∞</div>
              <div className="text-muted-foreground">Song Library</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">
                <Download className="h-8 w-8 mx-auto" />
              </div>
              <div className="text-muted-foreground">Offline Listening</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">PWA</div>
              <div className="text-muted-foreground">Mobile Ready</div>
            </div>
          </div>
        </section>
      </div>

      {/* AI Chat */}
      <AIChat
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onCreatePlaylist={handleCreatePlaylist}
      />

      {/* Floating AI Button */}
      {!isChatOpen && (
        <Button
          size="icon"
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-2xl z-30"
          onClick={() => setIsChatOpen(true)}
          data-testid="button-floating-ai"
        >
          <Bot className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
}