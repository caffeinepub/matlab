import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, Loader2 } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  isLoading?: boolean;
}

export default function SearchBar({ value, onChange, onClear, isLoading }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Auto-focus on mount
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      onClear();
    }
  };

  return (
    <div className="relative group">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-600 dark:text-amber-400 transition-all duration-300 group-focus-within:scale-110">
        {isLoading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <Search className="w-5 h-5" />
        )}
      </div>
      
      <Input
        ref={inputRef}
        type="text"
        placeholder="Type an English word..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        className="pl-12 pr-12 h-14 text-lg bg-white/80 dark:bg-black/40 border-amber-300 dark:border-amber-700 focus:border-amber-500 dark:focus:border-amber-500 focus:ring-amber-500/20 rounded-xl transition-all duration-300 placeholder:text-amber-400 dark:placeholder:text-amber-600"
      />
      
      {value && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onClear}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-amber-600 dark:text-amber-400 hover:text-amber-900 dark:hover:text-amber-100 hover:bg-amber-100 dark:hover:bg-amber-900/30 rounded-lg transition-all duration-300 animate-in fade-in zoom-in"
        >
          <X className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
}
