import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { MusicPlayer } from "@/components/MusicPlayer";
import { Button } from "@/components/ui/button";
import { Music } from "lucide-react";
import { useState } from "react";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  duration: number;
  url: string;
  thumbnail?: string;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [currentTrack, setCurrentTrack] = useState<Track | undefined>(undefined);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(false);

  //todo: remove mock functionality
  const mockTrack: Track = {
    id: "1",
    title: "Midnight Dreams",
    artist: "Luna Collective", 
    album: "Ethereal Nights",
    duration: 204,
    url: "https://example.com/track1"
  };

  const handlePlayPause = () => {
    if (!currentTrack) {
      // Start playing mock track
      setCurrentTrack(mockTrack);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
    console.log('Play/Pause toggled');
  };

  const handleNext = () => {
    console.log('Next track');
  };

  const handlePrevious = () => {
    console.log('Previous track');
  };

  const handleToggleExpand = () => {
    setIsPlayerExpanded(!isPlayerExpanded);
    console.log('Player expand toggled');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <div className="min-h-screen bg-background text-foreground">
            {/* Header */}
            <header className="sticky top-0 z-30 bg-background/80 backdrop-blur border-b">
              <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <Music className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <h1 className="text-xl font-display font-bold">TuneFlow</h1>
                </div>
                
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handlePlayPause}
                    data-testid="button-header-play"
                  >
                    {isPlaying ? "Pause" : "Play Demo"}
                  </Button>
                </div>
              </div>
            </header>

            {/* Main Content */}
            <main className={`${currentTrack && !isPlayerExpanded ? 'pb-20' : ''}`}>
              <Router />
            </main>

            {/* Music Player */}
            <MusicPlayer
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onNext={handleNext}
              onPrevious={handlePrevious}
              isExpanded={isPlayerExpanded}
              onToggleExpand={handleToggleExpand}
            />
          </div>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;