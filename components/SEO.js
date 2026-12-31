import Head from 'next/head';

const SITE = 'https://rikulauttia.com';
const MONOGRAM = `${SITE}/riku-lauttia-monogram.png`;

const SEO = ({
  title,
  description,
  canonical = 'https://rikulauttia.com/',
  ogImage = { url: MONOGRAM, width: 1200, height: 630, alt: 'RL, the monogram of Riku Lauttia' },
  ogType = 'website',
  twitterCard = 'summary_large_image',
  jsonLd = null,
  breadcrumbs = null,
}) => {
  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage.url} />
      <meta property="og:image:width" content={ogImage.width} />
      <meta property="og:image:height" content={ogImage.height} />
      <meta property="og:image:alt" content={ogImage.alt} />
      <meta property="og:site_name" content="Riku Lauttia" />
      <meta property="og:locale" content="en_GB" />

      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage.url} />
      <meta name="twitter:image:alt" content={ogImage.alt} />
      <meta name="twitter:creator" content="@rikulauttia" />
      <meta name="twitter:site" content="@rikulauttia" />

      {/* Additional Meta Tags */}
      <meta name="author" content="Riku Lauttia" />
      <meta name="robots" content="index, follow, max-image-preview:large" />

      {/* JSON-LD Structured Data */}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {/* Breadcrumb Structured Data */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              'itemListElement': breadcrumbs.map((crumb, index) => ({
                '@type': 'ListItem',
                'position': index + 1,
                'name': crumb.name,
                'item': crumb.url,
              })),
            }),
          }}
        />
      )}
    </Head>
  );
};

// One identity, referenced by @id from every page
const PERSON_ID = `${SITE}/#person`;

const personRef = {
  '@type': 'Person',
  '@id': PERSON_ID,
  'name': 'Riku Lauttia',
  'url': `${SITE}/`,
};

// Google rejects bare dates here: it wants a full datetime with a time zone.
// 09:00 UTC is the same calendar date from the US west coast to New Zealand.
const toDateTime = (date) => `${date}T09:00:00+00:00`;

export const getHomeSchema = ({ profile, about, work, education, updated }) => {
  const byId = (list, id) => list.find((item) => item.id === id);
  const teleste = byId(work, 'teleste');
  const turku = byId(education, 'turku');
  const aalto = byId(education, 'aalto');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE}/#profilepage`,
        'url': `${SITE}/`,
        'name': profile.title,
        'description': profile.description,
        'inLanguage': 'en',
        'dateModified': toDateTime(updated),
        'isPartOf': { '@id': `${SITE}/#website` },
        'primaryImageOfPage': {
          '@type': 'ImageObject',
          'url': MONOGRAM,
          'width': 1200,
          'height': 630,
        },
        'mainEntity': {
          ...personRef,
          'image': `${SITE}/images/riku-lauttia.webp`,
          'description': about[0],
          'email': profile.email,
          'jobTitle': teleste.role,
          'worksFor': {
            '@type': 'Organization',
            'name': teleste.name,
            'url': teleste.url,
          },
          'alumniOf': {
            '@type': 'CollegeOrUniversity',
            'name': turku.name,
            'url': turku.url,
          },
          // Degree in progress: an affiliation, not alumniOf
          'affiliation': {
            '@type': 'CollegeOrUniversity',
            'name': aalto.name,
            'url': aalto.url,
          },
          'sameAs': [
            'https://www.linkedin.com/in/rikulauttia',
            'https://github.com/rikulauttia',
            'https://x.com/rikulauttia',
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        'url': `${SITE}/`,
        'name': 'Riku Lauttia',
        'inLanguage': 'en',
        'publisher': { '@id': PERSON_ID },
      },
      ...work
        .filter((item) => item.role === 'Co-Founder')
        .map((item) => ({
          '@type': 'Organization',
          'name': item.name,
          'url': item.url,
          'founder': { '@id': PERSON_ID },
        })),
    ],
  };
};

export const getArticleSchema = (article) => {
  const url = `${SITE}/writing/${article.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': article.title,
    'description': article.excerpt,
    'url': url,
    'mainEntityOfPage': url,
    'inLanguage': 'en',
    'datePublished': toDateTime(article.publishedDate),
    'image': `${SITE}${article.image}`,
    'articleSection': article.category,
    'keywords': article.tags.join(', '),
    'author': personRef,
    'publisher': personRef,
  };
};

export const getBreadcrumbs = (path, label) => {
  const breadcrumbs = [{ name: 'Home', url: 'https://rikulauttia.com/' }];

  if (path !== '/') {
    breadcrumbs.push({
      name: label,
      url: `https://rikulauttia.com${path}`,
    });
  }

  return breadcrumbs;
};

export default SEO;
