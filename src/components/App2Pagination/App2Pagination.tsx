import { useState } from 'react';
import SearchForm from '../SearchForm/SearchForm';
import { fetchArticles } from '../../services/articleService';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import ArticleList from '../ArticleList/ArticleList';
import Pagination from '../Pagination/Pagination';

export default function App2Pagination() {
  const [topic, setTopic] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ['articles', topic, currentPage],
    queryFn: () => fetchArticles(topic, currentPage),
    enabled: topic !== '',
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.nbPages ?? 0;

  const handleSubmit = async (newTopic: string) => {
    setTopic(newTopic);
    setCurrentPage(1);
  };
  return (
    <>
      <button
        onClick={() =>
          setCurrentPage(currentPage > 1 ? currentPage - 1 : currentPage)
        }
        disabled={currentPage === 1}
      >
        Previous Page
      </button>
      <button
        onClick={() =>
          setCurrentPage(
            currentPage < totalPages ? currentPage + 1 : currentPage
          )
        }
        disabled={currentPage === totalPages}
      >
        Next Page
      </button>
      {isSuccess && totalPages > 0 && (
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      )}
      <SearchForm onSubmit={handleSubmit} />
      {isLoading && <p>Loading data, please wait...</p>}
      {isError && <p>Whoops, something went wrong! Please try again!</p>}
      {data && data.hits.length > 0 && <ArticleList items={data.hits} />}
    </>
  );
}
