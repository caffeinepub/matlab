import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useSearchWord(word: string) {
  const { actor, isFetching } = useActor();

  return useQuery<string | null>({
    queryKey: ['searchWord', word],
    queryFn: async () => {
      if (!actor || !word.trim()) return null;
      return actor.searchWord(word);
    },
    enabled: !!actor && !isFetching && word.trim().length > 0,
    staleTime: Infinity, // Dictionary data doesn't change
  });
}

export function usePartialMatches(prefix: string) {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['partialMatches', prefix],
    queryFn: async () => {
      if (!actor || !prefix.trim()) return [];
      return actor.getPartialMatches(prefix);
    },
    enabled: !!actor && !isFetching && prefix.trim().length > 0,
    staleTime: Infinity, // Dictionary data doesn't change
  });
}
