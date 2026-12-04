import Head from 'next/head';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Stack from '@/components/Stack';
import Domains from '@/components/Domains';
import Approach from '@/components/Approach';
import More from '@/components/More';
import Footer from '@/components/Footer';

/* type: service (a software team hired for projects), site-kind software
   deal: hero split, nav-centre, close close-type, footer footer-columns, rhythm space, buttons tonal, mark: the code-face logo (public/brand);
   palette oxblood-grey; type newsreader
   beats: moment line-carries-colour in #stack; scene dot-becomes-the-full-stop in #approach (cut to #more on the inverse) */

// rendered to plain HTML at build time with no React runtime in the browser: every word is in the file search engines read
export const config = { unstable_runtimeJS: false };

const TITLE = 'Grinbit: web, mobile and API development, end to end';
const DESCRIPTION = 'A software team with 10+ years and 20+ delivered projects in pharma, logistics, ERP, e-commerce and e-learning, building with React, Go, Node.js, Python and Kubernetes.';
// the site's address: SITE_URL when set, else the Vercel production domain at build time
const SITE = (process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  || 'http://localhost:5180').replace(/\/$/, '');
const URL_ = `${SITE}/grinbit/`;

// structured data for search engines: the organisation and what it offers
const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Grinbit',
  logo: `${URL_}brand/logo.svg`,
  description: 'Web, mobile and API development, end to end: 20+ projects delivered since 2016 across 12 business domains.',
  email: 'dcuttph03526@gmail.com',
  telephone: '+84983831222',
  knowsAbout: ['React', 'Next.js', 'Vue.js', 'React Native', 'Go', 'NestJS', '.NET', 'Python', 'Three.js', 'Kubernetes', 'SAP integration', 'ERP', 'E-commerce', 'Pharma manufacturing', 'Logistics', 'E-learning', 'Data mining'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: ['Web apps and admin portals', 'iOS and Android apps', 'Backends, APIs and data', '3D web and motion', 'Enterprise integration', 'Cloud and CI/CD'].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
};

export default function Page() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={URL_} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Grinbit" />
        <meta property="og:url" content={URL_} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content="20+ projects delivered across 12 domains. Web, mobile, APIs, 3D web and cloud." />
        <meta property="og:image" content={`${URL_}share.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#e2e2e2" />
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="service" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </Head>
      <Nav />
      <main id="top">
        <Hero />
        <Services />
        <Stack />
        <Domains />
        <Approach />
        <More />
      </main>
      <Footer />
    </>
  );
}
