import type {SanityImageSource} from '@sanity/image-url';
import type {ResolvedLink} from '~/lib/sanity/link';

export type SanityAccordion = {
  _type: 'accordion';
  _key: string;
  groups?: Array<{title: string; body: unknown}>;
};

export type SanityCallout = {
  _type: 'callout';
  _key: string;
  text: string;
  link?: ResolvedLink;
};

export type SanityGrid = {
  _type: 'grid';
  _key: string;
  items?: Array<{title: string; image: SanityImageSource; body: unknown}>;
};

export type SanityInstagram = {
  _type: 'instagram';
  _key: string;
  url: string;
};

export type SanityImageWithProductHotspots = {
  _type: 'imageWithProductHotspots';
  _key: string;
  image: SanityImageSource;
  showHotspots?: boolean;
};

export type SanityModule =
  | SanityAccordion
  | SanityCallout
  | SanityGrid
  | SanityInstagram
  | SanityImageWithProductHotspots;

export type SanityHeroContent =
  | {_type: 'productWithVariant'; productTitle?: string; productSlug?: string}
  | {_type: 'imageWithProductHotspots'; image: SanityImageSource; showHotspots?: boolean}
  | null;

export type SanityHero = {
  title?: string;
  description?: string;
  link?: ResolvedLink;
  content?: SanityHeroContent;
} | null;
