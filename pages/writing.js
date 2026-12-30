import ArticleList from '../components/ArticleList';
import Header from '../components/layout/Header';
import Layout from '../components/layout/Layout';
import SEO, { getBreadcrumbs } from '../components/SEO';
import { getArticles } from '../src/lib/content';

export default function Writing() {
  return (
    <Layout>
      <SEO
        title="Writing | Riku Lauttia"
        description="Notes on AI, software, systems and technology by Riku Lauttia."
        canonical="https://rikulauttia.com/writing"
        breadcrumbs={getBreadcrumbs('/writing', 'Writing')}
      />
      <Header />

      <section className="grid-page border-t border-line py-10 md:py-14">
        <h1 className="mb-6 text-[17px] md:mb-0">Writing</h1>
        <ArticleList articles={getArticles()} />
      </section>
    </Layout>
  );
}
