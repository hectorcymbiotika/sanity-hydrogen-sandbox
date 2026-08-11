import {Link} from 'react-router';
import {getLinkHref, type ResolvedLink} from '~/lib/sanity/link';

export function SanityLink({
  link,
  className,
  children,
}: {
  link: ResolvedLink;
  className?: string;
  children: React.ReactNode;
}) {
  const resolved = getLinkHref(link);

  if (!resolved) return <>{children}</>;

  if (link?._type === 'linkExternal') {
    return (
      <a
        href={resolved.href}
        className={className}
        target={resolved.newWindow ? '_blank' : undefined}
        rel={resolved.newWindow ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={resolved.href} className={className}>
      {children}
    </Link>
  );
}
