// Shared GROQ projection for a `link` array field (max 1 item: linkInternal | linkExternal).
// Resolves the internal reference's slug so the frontend never has to re-fetch it.
export const LINK_PROJECTION = `link[0]{
  _type,
  _type == "linkExternal" => {
    url,
    newWindow
  },
  _type == "linkInternal" => {
    "internal": reference->{
      _type,
      "slug": select(_type in ["product", "collection"] => store.slug.current, slug.current)
    }
  }
}`;

export type ResolvedLink =
  | {_type: 'linkExternal'; url: string; newWindow?: boolean}
  | {_type: 'linkInternal'; internal: {_type: string; slug: string | null} | null}
  | null
  | undefined;

/** Maps a resolved link projection to an in-app href. Returns null if unresolvable. */
export function getLinkHref(
  link: ResolvedLink,
): {href: string; newWindow?: boolean} | null {
  if (!link) return null;

  if (link._type === 'linkExternal') {
    return {href: link.url, newWindow: link.newWindow};
  }

  const internal = link.internal;
  switch (internal?._type) {
    case 'product':
      return internal.slug ? {href: `/products/${internal.slug}`} : null;
    case 'collection':
      return internal.slug ? {href: `/collections/${internal.slug}`} : null;
    case 'page':
      return internal.slug ? {href: `/pages/${internal.slug}`} : null;
    case 'home':
      return {href: '/'};
    default:
      return null;
  }
}
