import { useState, useEffect } from 'react';
import { fetchByTopic, fetchByQuery, MOCK_DATA } from '../utils/newsApi';

/**
 * Custom hook that fetches news for a given category.
 * Falls back to mock data if the API fails or returns empty.
 */
export default function useNews(category, queryOverride = null, itemsPerPage = 9) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const load = async () => {
      try {
        let data;
        if (queryOverride) {
          data = await fetchByQuery(queryOverride, category, 20);
        } else {
          data = await fetchByTopic(category, 20);
        }

        if (!cancelled) {
          if (data && data.length > 0) {
            setArticles(data);
          } else {
            // API returned empty – use mock data
            setArticles(MOCK_DATA[category] || []);
          }
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          console.warn('API fetch failed, using mock data:', err.message);
          setArticles(MOCK_DATA[category] || []);
          setLoading(false);
          // Don't set error if we have mock data
        }
      }
    };

    load();
    return () => { cancelled = true; };
  }, [category, queryOverride, retryCount]);

  // Reset page when category changes
  useEffect(() => { setPage(1); }, [category]);

  const retry = () => setRetryCount(c => c + 1);

  // Pagination
  const totalPages = Math.ceil(articles.length / itemsPerPage);
  const paginated = articles.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return { articles: paginated, allArticles: articles, loading, error, retry, page, setPage, totalPages };
}
