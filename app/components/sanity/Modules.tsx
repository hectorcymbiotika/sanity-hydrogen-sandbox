import {sanityBlockComponents} from '~/components/sanity/blocks';
import type {SanityModule} from '~/lib/sanity/types';

/** Renders the `home.modules` array using the same components as the Portable Text custom blocks. */
export function Modules({modules}: {modules?: SanityModule[] | null}) {
  if (!modules?.length) return null;

  return (
    <div className="sanity-modules">
      {modules.map((module) => {
        const Component = sanityBlockComponents[module._type];
        if (!Component) return null;
        return <Component key={module._key} value={module as never} />;
      })}
    </div>
  );
}
