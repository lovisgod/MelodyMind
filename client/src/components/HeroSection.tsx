import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Bot, Music, Zap } from "lucide-react";
import heroBackground from "@assets/generated_images/Music_visualization_hero_background_3aa53ef5.png";

interface HeroSectionProps {
  onGetStarted: () => void;
  onExplore: () => void;
  className?: string;
}

export function HeroSection({ onGetStarted, onExplore, className = "" }: HeroSectionProps) {
  return (
    <div className={`relative min-h-[80vh] flex items-center justify-center overflow-hidden ${className}`}>
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroBackground})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/60" />
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Badge */}
        <Badge 
          variant="secondary" 
          className="mb-6 bg-primary/10 text-primary border-primary/20 hover-elevate"
          data-testid="badge-ai-powered"
        >
          <Bot className="h-3 w-3 mr-1" />
          AI-Powered Music Discovery
        </Badge>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 text-white">
          Your Personal
          <span className="block text-primary">Music Curator</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Tell our AI what you're feeling, and watch as it crafts the perfect playlist from YouTube's vast music library. 
          Smart curation meets seamless listening.
        </p>

        {/* Features */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-10 text-sm">
          <div className="flex items-center gap-2 text-gray-300">
            <Sparkles className="h-4 w-4 text-primary" />
            AI-Curated Playlists
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Music className="h-4 w-4 text-primary" />
            YouTube Integration
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Zap className="h-4 w-4 text-primary" />
            Offline Listening
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={onGetStarted}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-base font-semibold"
            data-testid="button-get-started"
          >
            <Bot className="h-5 w-5 mr-2" />
            Start Discovering
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            onClick={onExplore}
            className="border-white/20 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-3 text-base font-semibold"
            data-testid="button-explore"
          >
            <Music className="h-5 w-5 mr-2" />
            Explore Music
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-white">1M+</div>
              <div className="text-sm text-gray-400">Songs Curated</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">50K+</div>
              <div className="text-sm text-gray-400">Playlists Created</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">99%</div>
              <div className="text-sm text-gray-400">Match Accuracy</div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-primary rounded-full animate-pulse opacity-60" />
      <div className="absolute top-40 right-20 w-3 h-3 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" />
      <div className="absolute bottom-40 right-1/3 w-2 h-2 bg-primary/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
    </div>
  );
}