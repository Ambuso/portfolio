import { JsonLd } from '@/components/JsonLd'
import { Approach } from '@/components/home/Approach'
import { Intro } from '@/components/home/Intro'
import { Contact, Experience, Maps, Writing } from '@/components/home/More'
import { MapKwetu, OpenSource } from '@/components/home/Projects'
import { Work } from '@/components/home/Work'
import { site } from '@/content/site'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  description: site.description,
  shareDescription: site.shareDescription,
  path: '/',
})

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: site.name,
          jobTitle: site.title,
          address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
          email: `mailto:${site.email}`,
          url: `${site.url}/`,
          sameAs: [site.github, site.linkedin],
        }}
      />
      <Intro />
      <Work />
      <Approach />
      <MapKwetu />
      <OpenSource />
      <Writing />
      <Maps />
      <Experience />
      <Contact />
    </>
  )
}
