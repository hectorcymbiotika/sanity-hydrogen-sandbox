import {useLoaderData} from 'react-router';
import type {Route} from './+types/pages.$handle';
import {defineQuery} from 'groq';
import {Query} from 'hydrogen-sanity';
import {Hero} from '~/components/sanity/Hero';
import {SanityPortableText} from '~/components/sanity/PortableText';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import {HERO_PROJECTION, PORTABLE_TEXT_PROJECTION} from '~/lib/sanity/queries';

export const meta: Route.MetaFunction = ({data}) => {
  const title = data?.sanityPage?.title ?? data?.shopifyPage?.title ?? '';
  return [{title: `Hydrogen | ${title}`}];
};

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 *
 * A page can be authored either as a Shopify Online Store page or as a Sanity `page`
 * document. Sanity is preferred when both exist for the same handle.
 */
async function loadCriticalData({context, request, params}: Route.LoaderArgs) {
  const {handle} = params;

  if (!handle) {
    throw new Error('Missing page handle');
  }

  const [{page: shopifyPage}, sanityPage] = await Promise.all([
    context.storefront.query(PAGE_QUERY, {
      variables: {handle},
    }),
    context.sanity.query(SANITY_PAGE_QUERY, {handle}),
  ]);

  if (!shopifyPage && !sanityPage) {
    throw new Response('Not Found', {status: 404});
  }

  if (shopifyPage) {
    redirectIfHandleIsLocalized(request, {handle, data: shopifyPage});
  }

  return {
    handle,
    shopifyPage,
    sanityPage,
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: Route.LoaderArgs) {
  return {};
}

export default function Page() {
  const {handle, shopifyPage, sanityPage} = useLoaderData<typeof loader>();

  if (sanityPage) {
    return (
      <div className="page">
        <Query
          query={SANITY_PAGE_QUERY}
          params={{handle}}
          options={{initial: sanityPage}}
        >
          {(data) =>
            data && (
              <>
                {data.showHero ? (
                  <Hero hero={data.hero} />
                ) : (
                  <header>
                    <h1>{data.title}</h1>
                  </header>
                )}
                <main>
                  <SanityPortableText value={data.body} />
                </main>
              </>
            )
          }
        </Query>
      </div>
    );
  }

  if (!shopifyPage) {
    // Unreachable: the loader 404s unless one of shopifyPage/sanityPage is set.
    return null;
  }

  return (
    <div className="page">
      <header>
        <h1>{shopifyPage.title}</h1>
      </header>
      <main dangerouslySetInnerHTML={{__html: shopifyPage.body}} />
    </div>
  );
}

const PAGE_QUERY = `#graphql
  query Page(
    $language: LanguageCode,
    $country: CountryCode,
    $handle: String!
  )
  @inContext(language: $language, country: $country) {
    page(handle: $handle) {
      handle
      id
      title
      body
      seo {
        description
        title
      }
    }
  }
` as const;

const SANITY_PAGE_QUERY = defineQuery(
  `*[_type == "page" && slug.current == $handle][0]{
    title,
    showHero,
    ${HERO_PROJECTION},
    "body": body${PORTABLE_TEXT_PROJECTION}
  }`,
);
