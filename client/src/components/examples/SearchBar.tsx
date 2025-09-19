import { SearchBar } from "../SearchBar";

export default function SearchBarExample() {
  const handleSearch = (query: string) => {
    console.log('Search query:', query);
  };

  const handleVoiceSearch = () => {
    console.log('Voice search triggered');
  };

  const handleResultSelect = (result: any) => {
    console.log('Search result selected:', result);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <SearchBar
        onSearch={handleSearch}
        onVoiceSearch={handleVoiceSearch}
        onResultSelect={handleResultSelect}
        isLoading={false}
      />
    </div>
  );
}