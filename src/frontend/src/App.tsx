import { useState } from 'react';
import SearchBar from './components/SearchBar';
import ResultDisplay from './components/ResultDisplay';
import SuggestionList from './components/SuggestionList';
import { useSearchWord, usePartialMatches } from './hooks/useQueries';
import { BookOpen } from 'lucide-react';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWord, setSelectedWord] = useState('');

  const wordToSearch = selectedWord || searchTerm;
  const { data: translation, isLoading: isSearching } = useSearchWord(wordToSearch);
  const { data: suggestions = [] } = usePartialMatches(searchTerm);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setSelectedWord('');
  };

  const handleSuggestionClick = (word: string) => {
    setSelectedWord(word);
    setSearchTerm(word);
  };

  const handleClear = () => {
    setSearchTerm('');
    setSelectedWord('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 dark:from-amber-950 dark:via-orange-950 dark:to-yellow-950">
      {/* Background Pattern */}
      <div 
        className="fixed inset-0 opacity-[0.03] dark:opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/generated/background-pattern.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Header */}
      <header className="relative z-10 border-b border-amber-200/50 dark:border-amber-800/30 bg-white/40 dark:bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3 justify-center">
            <img 
              src="/assets/generated/dictionary-icon.dim_256x256.png" 
              alt="Dictionary Icon" 
              className="w-12 h-12 animate-in fade-in zoom-in duration-500"
            />
            <h1 className="text-4xl font-bold text-amber-900 dark:text-amber-100 animate-in slide-in-from-left duration-500">
              matlab?
            </h1>
          </div>
          <p className="text-center text-amber-700 dark:text-amber-300 mt-2 text-sm animate-in fade-in duration-700 delay-150">
            English to Hindi Dictionary • Offline & Free
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 container mx-auto px-4 py-8 max-w-3xl">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
          {/* Search Section */}
          <div className="bg-white/60 dark:bg-black/30 backdrop-blur-md rounded-2xl shadow-xl border border-amber-200/50 dark:border-amber-800/30 p-6 transition-all duration-300 hover:shadow-2xl">
            <SearchBar 
              value={searchTerm}
              onChange={handleSearch}
              onClear={handleClear}
              isLoading={isSearching}
            />
            
            {/* Suggestions */}
            {searchTerm && suggestions.length > 0 && !selectedWord && (
              <SuggestionList 
                suggestions={suggestions}
                onSelect={handleSuggestionClick}
                currentSearch={searchTerm}
              />
            )}
          </div>

          {/* Results Section */}
          <ResultDisplay 
            word={wordToSearch}
            translation={translation}
            isLoading={isSearching}
            hasSearched={!!wordToSearch}
          />

          {/* Welcome Message */}
          {!searchTerm && (
            <div className="text-center space-y-4 py-12 animate-in fade-in duration-1000 delay-500">
              <BookOpen className="w-16 h-16 mx-auto text-amber-600 dark:text-amber-400 animate-pulse" />
              <h2 className="text-2xl font-semibold text-amber-900 dark:text-amber-100">
                Welcome to matlab?
              </h2>
              <p className="text-amber-700 dark:text-amber-300 max-w-md mx-auto">
                Start typing an English word above to find its Hindi translation. 
                Works completely offline!
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-amber-200/50 dark:border-amber-800/30 bg-white/40 dark:bg-black/20 backdrop-blur-sm py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-amber-700 dark:text-amber-300">
          <p>
            © {new Date().getFullYear()} matlab? • Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-amber-900 dark:text-amber-100 hover:underline transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
