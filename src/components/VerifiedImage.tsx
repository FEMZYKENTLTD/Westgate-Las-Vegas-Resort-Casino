import { useState } from 'react'
import { assetUrl } from '../data/resortData'

interface VerifiedImageProps {
  src: string
  alt: string
  className?: string
  wrapperClassName?: string
  priority?: boolean
}

export function VerifiedImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  wrapperClassName = 'relative h-full w-full overflow-hidden bg-[#111116]',
  priority = false,
}: VerifiedImageProps) {
  const [loaded, setLoaded] = useState(priority)
  const [errored, setErrored] = useState(false)

  const resolvedSrc = src.startsWith('http') || src.startsWith('/') ? src : assetUrl(src)

  if (errored) {
    return (
      <div
        className={`${wrapperClassName} flex flex-col items-center justify-center border border-[#D4AF37]/25 bg-[#0D0D12] p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 40 40" className="h-9 w-9 opacity-85" fill="none" aria-hidden="true">
          <path d="M20 4L25 14H15L20 4Z" fill="#E8CA68" />
          <path d="M11 8L15.5 16H8.5L11 8Z" fill="#D4AF37" />
          <path d="M29 8L31.5 16H24.5L29 8Z" fill="#D4AF37" />
          <path
            d="M7 19H11L14.5 31L18.5 20.5H21.5L25.5 31L29 19H33L27.5 35H24L20 25L16 35H12.5L7 19Z"
            fill="#FAF7F2"
          />
        </svg>
        <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
          Westgate Las Vegas
        </p>
        <p className="mt-1 max-w-xs text-xs text-[#A6A196]">{alt}</p>
      </div>
    )
  }

  return (
    <div className={wrapperClassName}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="image-shimmer pointer-events-none absolute inset-0 z-0"
        />
      )}
      <img
        src={resolvedSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-90'
        }`}
      />
    </div>
  )
}
