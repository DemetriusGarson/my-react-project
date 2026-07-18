import type { Article } from '../../types/article';
import ArticleItem from '../ArticleItem/ArticleItem';

interface ArticlesListProps {
  items: Article[];
}

export default function ArticlesList({ items }: ArticlesListProps) {
  return (
    <ul>
      {items.map(item => {
        return (
          <li key={item.objectID}>
            <ArticleItem articleItem={item} />
          </li>
        );
      })}
    </ul>
  );
}
