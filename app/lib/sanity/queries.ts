import {LINK_PROJECTION} from '~/lib/sanity/link';

// Projection shared by:
// - custom block types embedded in `portableText` (product.body, page.body)
// - the `home.modules` array, which uses the identical object shapes
// Keeping one projection means one set of render components (see components/sanity/blocks.tsx)
// works for both contexts.
export const MODULE_PROJECTION = `
  _type == "accordion" => {
    groups[]{title, body}
  },
  _type == "callout" => {
    text,
    ${LINK_PROJECTION}
  },
  _type == "grid" => {
    items[]{title, image, body}
  },
  _type == "instagram" => {
    url
  },
  _type == "imageWithProductHotspots" => {
    image,
    showHotspots
  }
`;

// Resolves references inside Portable Text mark definitions (annotations).
const MARK_DEFS_PROJECTION = `
  markDefs[]{
    ...,
    _type == "linkInternal" => {
      "internal": reference->{
        _type,
        "slug": select(_type in ["product", "collection"] => store.slug.current, slug.current)
      }
    },
    _type == "linkProduct" => {
      "productSlug": productWithVariant.product->store.slug.current
    }
  }
`;

export const PORTABLE_TEXT_PROJECTION = `[]{
  ...,
  ${MARK_DEFS_PROJECTION},
  ${MODULE_PROJECTION}
}`;

export const HERO_PROJECTION = `hero{
  title,
  description,
  ${LINK_PROJECTION},
  "content": content[0]{
    _type,
    _type == "productWithVariant" => {
      "productTitle": product->store.title,
      "productSlug": product->store.slug.current
    },
    _type == "imageWithProductHotspots" => {
      image,
      showHotspots
    }
  }
}`;
