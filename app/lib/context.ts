import {createHydrogenContext, CacheShort} from '@shopify/hydrogen';
import {createSanityContext} from 'hydrogen-sanity';
import {PreviewSession} from 'hydrogen-sanity/preview/session';
import {isPreviewEnabled} from 'hydrogen-sanity/preview';
import {AppSession} from '~/lib/session';
import {CART_QUERY_FRAGMENT} from '~/lib/fragments';
import type {CartApiQueryFragment} from 'storefrontapi.generated';

// Automatically augment HydrogenAdditionalContext with the additional context type
type AdditionalContextType = {
  sanity: Awaited<ReturnType<typeof createSanityContext>>;
};

declare global {
  interface HydrogenAdditionalContext extends AdditionalContextType {}

  // Augment HydrogenCustomCartFragment with the codegen'd cart fragment type so
  // that context.cart.get() and all cart mutations return the extended cart type.
  interface HydrogenCustomCartFragment extends CartApiQueryFragment {}
}

/**
 * Creates Hydrogen context for React Router 7.9.x
 * Returns HydrogenRouterContextProvider with hybrid access patterns
 * */
export async function createHydrogenRouterContext(
  request: Request,
  env: Env,
  executionContext: ExecutionContext,
) {
  /**
   * Open a cache instance in the worker and a custom session instance.
   */
  if (!env?.SESSION_SECRET) {
    throw new Error('SESSION_SECRET environment variable is not set');
  }

  const waitUntil = executionContext.waitUntil.bind(executionContext);
  const [cache, session, previewSession] = await Promise.all([
    caches.open('hydrogen'),
    AppSession.init(request, [env.SESSION_SECRET]),
    PreviewSession.init(request, [env.SESSION_SECRET]),
  ]);

  const sanity = await createSanityContext({
    request,
    cache,
    waitUntil,
    // hydrogen-sanity defaults to CacheLong() (1hr, 23hr stale-while-revalidate), which makes
    // Studio edits appear to "not show up" for up to an hour. Editorial content changes far more
    // often than commerce data, so use a short cache here instead.
    defaultStrategy: CacheShort(),
    client: {
      projectId: env.SANITY_PROJECT_ID,
      dataset: env.SANITY_DATASET,
      apiVersion: env.SANITY_API_VERSION || '2025-02-19',
      useCdn: true,
      stega: {
        enabled: isPreviewEnabled(env.SANITY_PROJECT_ID, previewSession),
        studioUrl: 'http://localhost:3333',
      },
    },
    // Preview mode needs a Viewer token — omit it until SANITY_PREVIEW_TOKEN is set,
    // since passing `preview` with an empty token throws.
    preview: env.SANITY_PREVIEW_TOKEN
      ? {token: env.SANITY_PREVIEW_TOKEN, session: previewSession}
      : undefined,
  });

  const additionalContext = {
    // Additional context for custom properties, CMS clients, 3P SDKs, etc.
    // These will be available as both context.propertyName and context.get(propertyContext)
    sanity,
  } as const;

  const hydrogenContext = createHydrogenContext(
    {
      env,
      request,
      cache,
      waitUntil,
      session,
      // Or detect from URL path based on locale subpath, cookies, or any other strategy
      i18n: {language: 'EN', country: 'US'},
      cart: {
        queryFragment: CART_QUERY_FRAGMENT,
      },
    },
    additionalContext,
  );

  return hydrogenContext;
}
