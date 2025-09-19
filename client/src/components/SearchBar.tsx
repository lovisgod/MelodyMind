import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { 
  Search, 
  Mic, 
  X, 
  Clock, 
  TrendingUp,
  Music,
  Play
} from "lucide-react";
import albumPlaceholder from "@assets/generated_images/Album_cover_placeholder_design_5cee805f.png";

interface SearchResult {
  id: string;
  type: 'track' | 'artist' | 'album' | 'playlist';
  title: string;
  subtitle?: string;
  thumbnail?: string;
  duration?: number;
  url?: string;
}

interface SearchBarProps {
  onSearch: (query: string) => void;
  onVoiceSearch: () => void;
  onResultSelect: (result: SearchResult) => void;
  isLoading?: boolean;
  className?: string;
}

export function SearchBar({
  onSearch,
  onVoiceSearch,
  onResultSelect,
  isLoading = false,
  className = ""
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  //todo: remove mock functionality
  const recentSearches = [
    "lofi hip hop",
    "synthwave",
    "acoustic covers",
    "90s alternative"
  ];

  const trendingSearches = [
    "AI-generated music",
    "bedroom pop",
    "dark ambient",
    "future funk"
  ];

  const mockResults: SearchResult[] = [
    {
      id: "1",
      type: "track",
      title: "Midnight City",
      subtitle: "M83",
      duration: 243,
      url: "https://example.com/track1"
    },
    {
      id: "2", 
      type: "artist",
      title: "Daft Punk",
      subtitle: "Artist • 23.4M monthly listeners"
    },
    {
      id: "3",
      type: "album",
      title: "Random Access Memories",
      subtitle: "Daft Punk • 2013"
    }
  ];

  const handleInputChange = (value: string) => {
    setQuery(value);
    setIsExpanded(true);
    
    // Simulate search
    if (value.length > 2) {
      setTimeout(() => {
        setSearchResults(mockResults);
      }, 300);
    } else {
      setSearchResults([]);
    }
  };

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query);
      setIsExpanded(false);
      console.log('Search triggered:', query);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    } else if (e.key === 'Escape') {
      setIsExpanded(false);
      setQuery("");
    }
  };

  const handleResultClick = (result: SearchResult) => {
    onResultSelect(result);
    setQuery(result.title);
    setIsExpanded(false);
    console.log('Result selected:', result);
  };

  const handleRecentSearch = (search: string) => {
    setQuery(search);
    onSearch(search);
    setIsExpanded(false);
    console.log('Recent search selected:', search);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'track':
        return <Music className="h-4 w-4" />;
      case 'artist':
        return <div className="w-4 h-4 rounded-full bg-muted" />;
      case 'album':
        return <div className="w-4 h-4 rounded bg-muted" />;
      case 'playlist':
        return <div className="w-4 h-4 rounded bg-primary/20" />;
      default:
        return <Music className="h-4 w-4" />;
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyPress}
          onFocus={() => setIsExpanded(true)}
          placeholder="Search for songs, artists, or ask AI to curate..."
          className="pl-10 pr-20 py-3 rounded-full bg-muted/50 border-0 focus-visible:ring-1"
          data-testid="input-search"
        />
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={onVoiceSearch}
            className="h-8 w-8 rounded-full"
            data-testid="button-voice-search"
          >
            <Mic className="h-4 w-4" />
          </Button>
          {query && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setQuery("");
                setSearchResults([]);
                setIsExpanded(false);
              }}
              className="h-8 w-8 rounded-full"
              data-testid="button-clear-search"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Search Dropdown */}
      {isExpanded && (
        <Card className="absolute top-full left-0 right-0 mt-2 z-50 shadow-2xl border">
          <ScrollArea className="max-h-96">
            <div className="p-4">
              {/* Search Results */}
              {searchResults.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-3 text-muted-foreground">Search Results</h4>
                  <div className="space-y-2">
                    {searchResults.map((result) => (
                      <div
                        key={result.id}
                        className="flex items-center gap-3 p-2 rounded-lg hover-elevate cursor-pointer"
                        onClick={() => handleResultClick(result)}
                        data-testid={`search-result-${result.id}`}
                      >
                        <div className="w-10 h-10 rounded-md overflow-hidden bg-muted flex items-center justify-center">
                          {result.thumbnail ? (
                            <img
                              src={result.thumbnail}
                              alt={result.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            getResultIcon(result.type)
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{result.title}</p>
                          {result.subtitle && (
                            <p className="text-sm text-muted-foreground truncate">
                              {result.subtitle}
                            </p>
                          )}
                        </div>
                        {result.duration && (
                          <span className="text-sm text-muted-foreground font-mono">
                            {formatDuration(result.duration)}
                          </span>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100"
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log('Play result:', result.id);
                          }}
                        >
                          <Play className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent Searches */}
              {query.length === 0 && (
                <>
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3 text-muted-foreground flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Recent Searches
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((search, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="cursor-pointer hover-elevate"
                          onClick={() => handleRecentSearch(search)}
                          data-testid={`recent-search-${index}`}
                        >
                          {search}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Trending */}
                  <div>
                    <h4 className="text-sm font-medium mb-3 text-muted-foreground flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Trending
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {trendingSearches.map((search, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="cursor-pointer hover-elevate"
                          onClick={() => handleRecentSearch(search)}
                          data-testid={`trending-search-${index}`}
                        >
                          {search}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* No Results */}
              {query.length > 2 && searchResults.length === 0 && !isLoading && (
                <div className="text-center py-8 text-muted-foreground">
                  <Music className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No results found for "{query}"</p>
                  <p className="text-sm mt-1">Try a different search or ask our AI for recommendations</p>
                </div>
              )}

              {/* Loading */}
              {isLoading && (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  <p className="text-muted-foreground mt-2">Searching...</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </Card>
      )}

      {/* Backdrop */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsExpanded(false)}
        />
      )}
    </div>
  );
}