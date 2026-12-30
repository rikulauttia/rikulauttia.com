import Layout from '../components/layout/Layout';
import SEO, { getHomeSchema } from '../components/SEO';
import {
  getProfile,
  getAbout,
  getEducation,
  getWork,
  getArticles,
  getUpdated,
} from '../src/lib/content';

const introLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/rikulauttia' },
  { name: 'GitHub', href: 'https://github.com/rikulauttia' },
  { name: 'X', href: 'https://x.com/rikulauttia' },
  { name: 'Email', href: 'mailto:riku@lauttia.com' },
];

const HomePage = () => {
  const profile = getProfile();
  const about = getAbout();
  const education = getEducation();
  const work = getWork();
  const articles = getArticles();

  const timeline = [...work, ...education];

  return (
    <Layout>
      <SEO
        title={profile.title}
        description={profile.description}
        jsonLd={getHomeSchema({ profile, about, work, education, updated: getUpdated() })}
      />

      {/* Introduction */}
      <section className="wrap pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="flex items-center justify-center gap-5 sm:gap-7">
          <img
            src="/images/riku-lauttia.webp"
            alt="Riku Lauttia"
            width="600"
            height="600"
            className="h-24 w-24 shrink-0 rounded-full object-cover sm:h-32 sm:w-32 md:h-40 md:w-40"
          />

          <div>
            <h1 className="text-3xl tracking-tight sm:text-4xl md:text-5xl">
              Riku Lauttia
            </h1>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
              {introLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={
                      link.href.startsWith('mailto:')
                        ? undefined
                        : 'noopener noreferrer'
                    }
                    className="link"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Experience & education */}
      <section id="work" className="wrap scroll-mt-20 pb-12 md:pb-16">
        <h2 className="sr-only">Experience and education</h2>
        <ul className="space-y-10 md:space-y-11">
          {timeline.map((item) => (
            <li
              key={item.id}
              className="md:grid md:grid-cols-[5.5rem_4rem_1fr] md:gap-x-6"
            >
              <div className="whitespace-nowrap text-[13px] tabular-nums text-ink-faint md:pt-1">
                {item.period}
                {item.periodNote && (
                  <>
                    {' '}
                    <span className="md:block">{item.periodNote}</span>
                  </>
                )}
              </div>
              {/* The organisation name beside it is the accessible link */}
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden="true"
                tabIndex={-1}
                className="mt-3 flex h-11 w-11 items-center justify-center transition-opacity duration-150 hover:opacity-60 md:mt-0"
              >
                <img
                  src={item.logo}
                  alt={`${item.name} logo`}
                  width={item.logoWidth}
                  height={item.logoHeight}
                  className={`h-full w-full object-contain${item.logoInset ? ' p-1' : ''}`}
                />
              </a>
              <div className="mt-3 max-w-prose md:mt-0">
                <h3 className="text-[18px] font-medium tracking-normal">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    {item.name}
                  </a>
                </h3>
                {item.role && (
                  <p className="text-[15px] text-ink-muted">{item.role}</p>
                )}
                <div className="mt-2 space-y-3">
                  {item.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {item.thesis && (
                    <p>
                      Thesis:{' '}
                      <a
                        href={item.thesis.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link"
                      >
                        {item.thesis.title}
                      </a>
                    </p>
                  )}
                </div>
                {item.link && (
                  <p className="mt-3 text-[15px]">
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {item.link.label}
                    </a>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* About */}
      <section id="about" className="wrap scroll-mt-20 py-12 md:py-16">
        <h2 className="text-2xl tracking-tight md:text-[28px]">about</h2>
        <div className="mt-6 max-w-prose space-y-5 font-normal text-ink">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Writing */}
      <section id="writing" className="wrap scroll-mt-20 py-12 md:py-16">
        <h2 className="text-2xl tracking-tight md:text-[28px]">writing</h2>
        <ul className="mt-8 max-w-prose space-y-2">
          {articles.map((article) => (
            <li key={article.id}>
              <a
                href={`/writing/${article.slug}`}
                className="group flex items-baseline justify-between gap-4 py-2"
              >
                <span className="font-normal text-ink">{article.title}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-ink-faint transition-transform duration-150 group-hover:translate-x-0.5"
                >
                  &rarr;
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
};

export default HomePage;
