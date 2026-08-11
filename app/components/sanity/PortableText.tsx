import {PortableText, type PortableTextComponents} from '@portabletext/react';
import {Link} from 'react-router';
import {getLinkHref} from '~/lib/sanity/link';
import {sanityBlockComponents} from '~/components/sanity/blocks';

const components: PortableTextComponents = {
  types: sanityBlockComponents,
  marks: {
    linkExternal: ({value, children}) => {
      const resolved = getLinkHref({_type: 'linkExternal', ...value});
      if (!resolved) return <>{children}</>;
      return (
        <a
          href={resolved.href}
          target={resolved.newWindow ? '_blank' : undefined}
          rel={resolved.newWindow ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      );
    },
    linkInternal: ({value, children}) => {
      const resolved = getLinkHref({_type: 'linkInternal', ...value});
      if (!resolved) return <>{children}</>;
      return <Link to={resolved.href}>{children}</Link>;
    },
    linkEmail: ({value, children}) => (
      <a href={`mailto:${value?.email}`}>{children}</a>
    ),
    linkProduct: ({value, children}) => {
      if (!value?.productSlug) return <>{children}</>;
      return <Link to={`/products/${value.productSlug}`}>{children}</Link>;
    },
  },
};

/** Renders `product.body` / `page.body` Portable Text, including the custom page-builder blocks. */
export function SanityPortableText({value}: {value: unknown}) {
  if (!value) return null;
  return <PortableText value={value as never} components={components} />;
}
