import {Link} from 'react-router';
import {SanityImage} from '~/components/sanity/SanityImage';
import {SanityLink} from '~/components/sanity/SanityLink';
import type {SanityHero} from '~/lib/sanity/types';

export function Hero({hero}: {hero: SanityHero}) {
  if (!hero) return null;

  const {title, description, link, content} = hero;

  return (
    <section className="sanity-hero">
      {title && <h1>{title}</h1>}
      {description && <p>{description}</p>}
      {link && (
        <SanityLink link={link} className="sanity-hero-link">
          Learn more
        </SanityLink>
      )}
      {content?._type === 'productWithVariant' && content.productSlug && (
        <Link to={`/products/${content.productSlug}`} className="sanity-hero-product">
          Shop {content.productTitle ?? 'now'}
        </Link>
      )}
      {content?._type === 'imageWithProductHotspots' && (
        <SanityImage image={content.image} width={1600} />
      )}
    </section>
  );
}
