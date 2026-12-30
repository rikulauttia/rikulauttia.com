import { formatDate } from '../src/lib/content';

const ArticleList = ({ articles }) => (
  <ul className="space-y-5">
    {articles.map((article) => (
      <li key={article.id} className="sm:flex sm:items-baseline sm:justify-between sm:gap-8">
        <a href={`/writing/${article.slug}`} className="title-link">
          {article.title}
        </a>
        <time dateTime={article.publishedDate} className="meta block shrink-0">
          {formatDate(article.publishedDate, { month: 'short' })}
        </time>
      </li>
    ))}
  </ul>
);

export default ArticleList;
