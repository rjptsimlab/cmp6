import { useState } from 'react';
import { BrandMark } from './BrandMark';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  aspectClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

/**
 * Resilient image wrapper implementing the Zero-Broken-Image Policy.
 * Renders a refined sandstone/indigo architectural fallback if an asset fails.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  aspectClassName = 'aspect-[4/3]',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackTitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#EFEAE1] ${aspectClassName} ${containerClassName}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={loading === 'eager' ? 'sync' : 'async'}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${className}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EFEAE1] via-[#F7F4EE] to-[#E9E5DE] text-[#252B3A]">
          <BrandMark className="w-8 h-8 opacity-60 mb-3" />
          <p className="text-xs font-medium text-[#5D5C5A]">
            {fallbackTitle || alt}
          </p>
        </div>
      )}
    </div>
  );
}
