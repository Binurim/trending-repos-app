import { useRef, useCallback } from 'react';
import RepoCard from '../../components/RepoCard';
import './TrendingPage.css';
import useRepositories from '../../hooks/useRepositories';

const TrendingPage = () => {
  // Custom hook to fetch repositories, pagination, loading, and error handling
  const { repos, hasMore, loadNextPage, error, loading } = useRepositories();

  const observer = useRef();

  const lastElementRef = useCallback(
    (node) => {
      // prevent triggering while loading
      if (loading) return;

      if (observer.current) {
        observer.current.disconnect();
      }
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadNextPage();
        }
      });
      if (node) {
        observer.current.observe(node);
      }
    },
    [hasMore, loadNextPage, loading]
  );

  return (
    <div className="trending-container">
      {error ? (
        <div className="alert alert-danger mb-4 shadow-sm rounded">{error}</div>
      ) : (
        <>
          {repos.map((repo, index) => {
            const isLast = index === repos.length - 1;
            return (
              <div key={repo.id} ref={isLast ? lastElementRef : null}>
                <RepoCard repo={repo} />
              </div>
            );
          })}
          {loading && <p className="loading-text">Loading...</p>}
          {!hasMore && !loading && (
            <p className="no-more-text">No more repositories to show.</p>
          )}
        </>
      )}
    </div>
  );
};

export default TrendingPage;
