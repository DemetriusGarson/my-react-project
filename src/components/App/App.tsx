import SearchForm from '../SearchForm/SearchForm';
import { useState } from 'react';
import ArticlesList from '../ArticlesList/ArticlesList';
import type { Article } from '../../types/article';
import { fetchArticles } from '../../services/articleService';
import OrderForm from '../OrderForm/OrderForm';

export default function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isOrderForm, setIsOrderForm] = useState(false);

  const toggleOrderForm = () => setIsOrderForm(!isOrderForm);

  const handleSearch = async (topic: string) => {
    // Тут будемо виконувати HTTP-запит
    try {
      setLoading(true);
      setIsError(false);
      const data = await fetchArticles(topic);
      // console.log(data);
      setArticles(data);
    } catch {
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button type="button" onClick={toggleOrderForm}>
        {isOrderForm ? 'Скрыть Форму Заказа' : 'Показать Форму заказа'}
      </button>
      {isOrderForm && <OrderForm />}

      <SearchForm onSubmit={handleSearch} />
      {isLoading && <p>Please wait...</p>}
      {isError && <p>Something went wrong...</p>}
      {articles.length > 0 && <ArticlesList items={articles} />}
    </>
  );
}
