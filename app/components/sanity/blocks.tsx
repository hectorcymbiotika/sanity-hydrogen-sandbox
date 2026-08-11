import {PortableText} from '@portabletext/react';
import {SanityImage} from '~/components/sanity/SanityImage';
import {SanityLink} from '~/components/sanity/SanityLink';
import type {
  SanityAccordion,
  SanityCallout,
  SanityGrid,
  SanityInstagram,
  SanityImageWithProductHotspots,
} from '~/lib/sanity/types';

// Simple marks-only Portable Text (used for portableTextSimple fields: accordion/grid item body).
function SimpleText({value}: {value: unknown}) {
  if (!value) return null;
  return <PortableText value={value as never} />;
}

export function Accordion({value}: {value: SanityAccordion}) {
  return (
    <div className="sanity-accordion">
      {value.groups?.map((group, index) => (
        <details key={index} className="sanity-accordion-group">
          <summary>{group.title}</summary>
          <SimpleText value={group.body} />
        </details>
      ))}
    </div>
  );
}

export function Callout({value}: {value: SanityCallout}) {
  return (
    <div className="sanity-callout">
      <SanityLink link={value.link} className="sanity-callout-link">
        <p>{value.text}</p>
      </SanityLink>
    </div>
  );
}

export function Grid({value}: {value: SanityGrid}) {
  return (
    <div className="sanity-grid">
      {value.items?.map((item, index) => (
        <div key={index} className="sanity-grid-item">
          <SanityImage image={item.image} alt={item.title} width={600} />
          <h3>{item.title}</h3>
          <SimpleText value={item.body} />
        </div>
      ))}
    </div>
  );
}

export function Instagram({value}: {value: SanityInstagram}) {
  if (!value.url) return null;
  return (
    <a
      className="sanity-instagram"
      href={value.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      View on Instagram
    </a>
  );
}

export function ImageWithProductHotspots({
  value,
}: {
  value: SanityImageWithProductHotspots;
}) {
  // Interactive hotspot pins aren't implemented yet — this renders the base image.
  return (
    <div className="sanity-image">
      <SanityImage image={value.image} width={1200} />
    </div>
  );
}

/** Shared type→component map, used for both Portable Text custom blocks and the `home.modules` array. */
export const sanityBlockComponents = {
  accordion: Accordion,
  callout: Callout,
  grid: Grid,
  instagram: Instagram,
  imageWithProductHotspots: ImageWithProductHotspots,
} as const;
