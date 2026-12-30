import ArticleList from '../components/ArticleList';
import Layout from '../components/layout/Layout';
import Section from '../components/layout/Section';
import SEO, { getHomeSchema } from '../components/SEO';
import Timeline from '../components/Timeline';
import {
  getProfile,
  getAbout,
  getEducation,
  getSocialLinks,
  getWork,
  getArticles,
  getUpdated,
} from '../src/lib/content';

const HomePage = () => {
  const profile = getProfile();
  const about = getAbout();
  const education = getEducation();
  const work = getWork();

  return (
    <Layout>
      <SEO
        title={profile.title}
        description={profile.description}
        jsonLd={getHomeSchema({ profile, about, work, education, updated: getUpdated() })}
      />

      <header className="flex items-center gap-5 py-10 md:grid-page md:items-center md:py-20">
        <img
          src="/images/riku-lauttia.webp"
          alt="Riku Lauttia"
          width="600"
          height="600"
          className="h-24 w-24 shrink-0 rounded-full object-cover md:h-32 md:w-32"
        />
        <div>
          <h1 className="text-[30px] leading-tight md:text-[44px]">Riku Lauttia</h1>
          <ul className="-mb-1.5 mt-1 flex flex-wrap gap-x-5 text-[15px] md:mt-2 md:gap-x-6">
            {getSocialLinks().map(({ platform, url }) => (
              <li key={platform}>
                <a
                  href={url}
                  {...(url.startsWith('mailto:')
                    ? {}
                    : { target: '_blank', rel: 'me noopener noreferrer' })}
                  className="title-link inline-block py-1.5 text-ink-muted hover:text-ink"
                >
                  {platform}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <Section id="about" title="About">
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Section>

      <Section id="work" title="Experience">
        <Timeline items={work} />
      </Section>

      <Section id="education" title="Education">
        <Timeline items={education} />
      </Section>

      <Section id="writing" title="Writing">
        <ArticleList articles={getArticles()} />
      </Section>
    </Layout>
  );
};

export default HomePage;
