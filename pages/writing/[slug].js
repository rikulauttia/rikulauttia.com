import fs from 'fs';
import path from 'path';
import Header from '../../components/layout/Header';
import Layout from '../../components/layout/Layout';
import SEO, { getArticleSchema, getBreadcrumbs } from '../../components/SEO';
import { formatDate, getArticleBySlug, getArticles } from '../../src/lib/content';

export default function ArticlePage({ article, html }) {
  if (!article) {
    return null;
  }

  return (
    <Layout>
      <SEO
        title={`${article.title} | Riku Lauttia`}
        description={article.excerpt || `${article.title} — writing by Riku Lauttia.`}
        canonical={`https://rikulauttia.com/writing/${article.slug}`}
        ogType="article"
        ogImage={{
          url: `https://rikulauttia.com${article.image}`,
          width: article.imageWidth,
          height: article.imageHeight,
          alt: article.title,
        }}
        jsonLd={getArticleSchema(article)}
        breadcrumbs={getBreadcrumbs(`/writing/${article.slug}`, article.title)}
      />

      <Header />

      <article className="grid-page border-t border-line py-10 md:py-14">
        <div className="meta mb-6 flex flex-wrap gap-x-4 md:mb-0 md:block md:pt-1.5">
          <time dateTime={article.publishedDate} className="block">
            {formatDate(article.publishedDate, { month: 'long', day: 'numeric' })}
          </time>
          <p>{article.category}</p>
          <p>{article.readingTime}</p>
        </div>

        <div className="min-w-0">
          <h1 className="text-[28px] leading-tight md:text-[34px]">{article.title}</h1>
          <p className="meta mt-4">By Riku Lauttia</p>
          <div
            className="article-body mt-8"
            dangerouslySetInnerHTML={{ __html: html }}
          />
          <p className="mt-14">
            <a href="/writing" className="link">
              All writing
            </a>
          </p>
        </div>
      </article>
    </Layout>
  );
}

export async function getStaticPaths() {
  const articles = getArticles();

  return {
    paths: articles.map((article) => ({ params: { slug: article.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    return { notFound: true };
  }

  const filePath = path.join(
    process.cwd(),
    'src/content/articles',
    `${article.slug}.html`
  );
  const html = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';

  return { props: { article, html } };
}
