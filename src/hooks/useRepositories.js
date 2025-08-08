import { useState, useEffect, useCallback } from 'react';
import { fetchTrendingRepos } from '../services/githubService';

const useRepositories = () => {
  const [page, setPage] = useState(1);
  const [repos, setRepos] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadRepos = async () => {
      setLoading(true);
      setError('');
      try {
        const { items, totalCountOfRepos } = await fetchTrendingRepos(page);
        setRepos((prev) => [...prev, ...items]);
        const totalLoaded = (page - 1) * 30 + items.length;
        setHasMore(totalLoaded < totalCountOfRepos);
      } catch (err) {
        setError('Failed to fetch repositories. Please try again later.');
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    };
    loadRepos();
  }, [page]);

  const loadNextPage = useCallback(() => {
    if (!loading && hasMore) {
      setPage((prev) => prev + 1);
    }
  }, [hasMore, loading]);

  return { repos, hasMore, loadNextPage, error, loading };
};

export default useRepositories;
