import {useImageUrl} from 'hydrogen-sanity';
import type {SanityImageSource} from '@sanity/image-url';

export function SanityImage({
  image,
  alt,
  width = 800,
  height,
  className,
  loading = 'lazy',
}: {
  image: SanityImageSource | null | undefined;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'lazy' | 'eager';
}) {
  if (!image) return null;

  let builder = useImageUrl(image).width(width).auto('format');
  if (height) builder = builder.height(height);

  return (
    <img
      src={builder.url()}
      alt={alt ?? ''}
      width={width}
      height={height}
      className={className}
      loading={loading}
    />
  );
}
