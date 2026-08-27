import React, { useState, useRef, useEffect } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackText?: string;
  isLcp?: boolean;
  pictureClassName?: string;
  skeletonTheme?: 'dark' | 'light';
  showSkeleton?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = 'Foto proyek konstruksi bangunan karya Bangun Jaya Konstruksi Indonesia',
  className = '',
  pictureClassName = 'w-full h-full block relative',
  style,
  fallbackText = 'Construction Image',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  isLcp = false,
  skeletonTheme = 'dark',
  showSkeleton = true,
  onLoad,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Check if image is already complete in browser cache
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`flex items-center justify-center text-center select-none ${className}`}
        style={{
          backgroundColor: '#2a2a2a',
          color: '#d1d5db',
          fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.04em',
          width: '100%',
          height: '100%',
          minHeight: '100px',
          padding: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          ...style,
        }}
      >
        <span style={{ color: '#d1d5db', fontSize: '13px', textTransform: 'uppercase', textAlign: 'center' }}>
          {fallbackText}
        </span>
      </div>
    );
  }

  // Generate responsive srcsets for Unsplash and standard image URLs
  const baseUrl = src.includes('?') ? src.split('?')[0] : src;
  const isUnsplash = src.includes('unsplash.com');

  const avifSrcSet = isUnsplash
    ? `${baseUrl}?auto=format&fit=crop&fm=avif&w=400&q=80 400w, ${baseUrl}?auto=format&fit=crop&fm=avif&w=800&q=80 800w, ${baseUrl}?auto=format&fit=crop&fm=avif&w=1200&q=80 1200w, ${baseUrl}?auto=format&fit=crop&fm=avif&w=1600&q=80 1600w, ${baseUrl}?auto=format&fit=crop&fm=avif&w=2400&q=80 2400w`
    : undefined;

  const webpSrcSet = isUnsplash
    ? `${baseUrl}?auto=format&fit=crop&fm=webp&w=400&q=80 400w, ${baseUrl}?auto=format&fit=crop&fm=webp&w=800&q=80 800w, ${baseUrl}?auto=format&fit=crop&fm=webp&w=1200&q=80 1200w, ${baseUrl}?auto=format&fit=crop&fm=webp&w=1600&q=80 1600w, ${baseUrl}?auto=format&fit=crop&fm=webp&w=2400&q=80 2400w`
    : undefined;

  const fallbackSrc = isUnsplash
    ? `${baseUrl}?auto=format&fit=crop&w=1200&q=80`
    : src;

  return (
    <div className={`relative w-full h-full overflow-hidden ${pictureClassName}`}>
      {/* Skeleton Loading Screen Overlay */}
      {showSkeleton && !isLoaded && (
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center transition-opacity duration-500 ${
            skeletonTheme === 'dark'
              ? 'bg-[#18191b] animate-shimmer-dark'
              : 'bg-[#EDEDED] animate-shimmer'
          }`}
          aria-hidden="true"
        >
          {/* Subtle blueprint grid / logo placeholder */}
          <div className="flex flex-col items-center gap-2 opacity-40">
            <svg
              className={`w-7 h-7 ${skeletonTheme === 'dark' ? 'text-white/40' : 'text-black/30'} animate-pulse`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12l6 4.5" />
            </svg>
            <div className={`h-1.5 w-16 rounded-full ${skeletonTheme === 'dark' ? 'bg-white/20' : 'bg-black/20'} animate-pulse`} />
          </div>
        </div>
      )}

      <picture className="w-full h-full block">
        {/* Priority 1: AVIF */}
        {avifSrcSet && (
          <source
            srcSet={avifSrcSet}
            sizes={sizes}
            type="image/avif"
          />
        )}
        {/* Priority 2: WebP */}
        {webpSrcSet && (
          <source
            srcSet={webpSrcSet}
            sizes={sizes}
            type="image/webp"
          />
        )}
        {/* Fallback <img> */}
        <img
          ref={imgRef}
          src={fallbackSrc}
          alt={alt}
          className={`${className} transition-opacity duration-500 ease-out ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={style}
          decoding="async"
          loading={isLcp ? undefined : 'lazy'}
          fetchPriority={isLcp ? 'high' : undefined}
          onLoad={(e) => {
            setIsLoaded(true);
            if (onLoad) onLoad(e);
          }}
          onError={() => setHasError(true)}
          {...props}
        />
      </picture>
    </div>
  );
};
