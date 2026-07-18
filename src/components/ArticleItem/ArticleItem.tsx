import type { Article } from '../../types/article';

interface ArticleProps {
  articleItem: Article;
}
export default function ArticleItem({ articleItem }: ArticleProps) {
  return (
    <>
      {/* <h3>{article.title}</h3> */}
      <a href={articleItem.url} target="_blank" rel="noreferrer noopener">
        {articleItem.title}
      </a>
    </>
  );
}
