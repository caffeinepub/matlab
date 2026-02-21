import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface ResultDisplayProps {
  word: string;
  translation: string | null | undefined;
  isLoading: boolean;
  hasSearched: boolean;
}

export default function ResultDisplay({ word, translation, isLoading, hasSearched }: ResultDisplayProps) {
  if (!hasSearched) {
    return null;
  }

  if (isLoading) {
    return (
      <Card className="bg-white/60 dark:bg-black/30 backdrop-blur-md border-amber-200/50 dark:border-amber-800/30 animate-in fade-in slide-in-from-bottom duration-500">
        <CardContent className="p-8 flex items-center justify-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-amber-600 dark:text-amber-400" />
          <p className="text-amber-700 dark:text-amber-300">Searching...</p>
        </CardContent>
      </Card>
    );
  }

  if (translation === null || translation === undefined) {
    return (
      <Card className="bg-white/60 dark:bg-black/30 backdrop-blur-md border-amber-200/50 dark:border-amber-800/30 animate-in fade-in slide-in-from-bottom duration-500">
        <CardContent className="p-8 text-center space-y-3">
          <AlertCircle className="w-12 h-12 mx-auto text-orange-500 dark:text-orange-400" />
          <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-100">
            Word Not Found
          </h3>
          <p className="text-amber-700 dark:text-amber-300">
            Sorry, we couldn't find a translation for "<span className="font-medium">{word}</span>".
          </p>
          <p className="text-sm text-amber-600 dark:text-amber-400">
            Try checking the spelling or searching for a different word.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-white/70 to-amber-50/70 dark:from-black/40 dark:to-amber-950/40 backdrop-blur-md border-amber-300/50 dark:border-amber-700/30 shadow-xl animate-in fade-in slide-in-from-bottom duration-500">
      <CardContent className="p-8 space-y-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1 animate-in zoom-in duration-500 delay-100" />
          <div className="flex-1 space-y-4">
            {/* English Word */}
            <div className="space-y-2 animate-in slide-in-from-left duration-500 delay-150">
              <p className="text-sm font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wide">
                English
              </p>
              <h2 className="text-3xl font-bold text-amber-900 dark:text-amber-100 capitalize">
                {word}
              </h2>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-amber-300 via-orange-300 to-amber-300 dark:from-amber-700 dark:via-orange-700 dark:to-amber-700 animate-in fade-in duration-500 delay-300" />

            {/* Hindi Translation */}
            <div className="space-y-2 animate-in slide-in-from-right duration-500 delay-200">
              <p className="text-sm font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wide">
                हिंदी (Hindi)
              </p>
              <h3 className="text-4xl font-semibold text-orange-700 dark:text-orange-300 hindi-text">
                {translation}
              </h3>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
