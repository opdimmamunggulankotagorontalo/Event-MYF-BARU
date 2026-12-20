import React, { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SkeletonImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  className?: string;
  imgClassName?: string;
  skeletonClassName?: string;
  aspectRatio?: string;
  clipOverflow?: boolean;
  showErrorIcon?: boolean;
}

/**
 * Reusable responsive image component with royal shimmer skeleton loading.
 * Automatically resolves cached images on mount and fades smoothly once decoded.
 */
export function SkeletonImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  loading = 'lazy',
  decoding = 'async',
  className = '',
  imgClassName = 'h-full w-full object-cover',
  skeletonClassName = '',
  aspectRatio,
  clipOverflow = true,
  showErrorIcon = true,
}: SkeletonImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
      setHasError(false);
    } else {
      setLoaded(false);
      setHasError(false);
    }
  }, [src]);

  return (
    <span
      className={`relative block ${clipOverflow ? 'overflow-hidden' : ''} ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {/* Royal purple + soft gold shimmer skeleton while image is loading */}
      {!loaded && !hasError && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[1] animate-skeleton overflow-hidden ${skeletonClassName}`}
        />
      )}

      {/* Subtle fallback surface if image fails to load */}
      {hasError && (
        <span
          aria-hidden="true"
          className="absolute inset-0 z-[1] flex items-center justify-center rounded-lg bg-[#1D1047]/80 text-[#B99AE1]"
        >
          {showErrorIcon && <ImageOff className="h-5 w-5 opacity-70" />}
        </span>
      )}

      <img
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        onLoad={() => {
          setLoaded(true);
          setHasError(false);
        }}
        onError={() => {
          setLoaded(true);
          setHasError(true);
        }}
        className={`transition-opacity duration-300 ease-out ${
          loaded && !hasError ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </span>
  );
}
