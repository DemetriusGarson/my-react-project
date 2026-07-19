import { useState } from 'react';
import SearchForm from '../SearchForm/SearchForm';
// import { fetchArticles } from '../../services/articleService';
// import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchArticlesInfinite } from '../../services/articleServiceInfinite';
import ArticleList from '../ArticleList/ArticleList';

export default function App3InfiniteQuery() {
  const [topic, setTopic] = useState('');

  const {
    data,
    fetchNextPage,
    isFetching,
    hasNextPage,
    isFetchingNextPage,
    isError,
    isLoading,
    isFetched,
  } = useInfiniteQuery({
    queryKey: ['article', topic],
    queryFn: ({ queryKey, pageParam }) => {
      const [, currentTopic] = queryKey;
      return fetchArticlesInfinite(currentTopic, pageParam);
    },
    initialPageParam: 0,
    getNextPageParam: lastResponse => {
      const nextPage = lastResponse.page + 1;
      return nextPage < lastResponse.nbPages ? nextPage : undefined;
    },
    enabled: topic !== '',
    select: data => {
      return { ...data, articles: data.pages.flatMap(page => page.hits) };
    },
  });

  const handleSubmit = (newTopic: string) => {
    setTopic(newTopic);
  };

  const articles = data?.articles ?? [];
  const hasArticles = articles.length > 0;
  const showNoResults = isFetched && !isError && !hasArticles;
  return (
    <>
      <SearchForm onSubmit={handleSubmit} />
      {isLoading && <p>Initializing data, please wait...</p>}
      {isError && <p>Some Error...</p>}
      {showNoResults && <p>No articles found try another search</p>}
      {hasArticles && (
        <>
          <ArticleList items={articles} />
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetching || !hasNextPage}
          >
            {isFetchingNextPage
              ? 'Loading more...'
              : hasNextPage
                ? 'Load More'
                : 'Nothing more to load'}
          </button>
        </>
      )}
    </>
  );
}
