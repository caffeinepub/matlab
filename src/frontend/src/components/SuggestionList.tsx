import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

interface SuggestionListProps {
  suggestions: string[];
  onSelect: (word: string) => void;
  currentSearch: string;
}

export default function SuggestionList({ suggestions, onSelect, currentSearch }: SuggestionListProps) {
  const displaySuggestions = suggestions.slice(0, 8);

  if (displaySuggestions.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 space-y-2 animate-in fade-in slide-in-from-top duration-300">
      <p className="text-xs font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wide px-1">
        Suggestions
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {displaySuggestions.map((word, index) => (
          <Button
            key={word}
            variant="ghost"
            onClick={() => onSelect(word)}
            className="justify-between h-auto py-3 px-4 bg-amber-50/50 dark:bg-amber-950/30 hover:bg-amber-100 dark:hover:bg-amber-900/40 border border-amber-200/50 dark:border-amber-800/30 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-md group animate-in fade-in slide-in-from-left"
            style={{ animationDelay: `${index * 30}ms` }}
          >
            <span className="text-amber-900 dark:text-amber-100 font-medium capitalize text-left">
              {word}
            </span>
            <ChevronRight className="w-4 h-4 text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
        ))}
      </div>
    </div>
  );
}
