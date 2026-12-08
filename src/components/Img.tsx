import { useState } from 'react'

// Photo that degrades to a flat tone if the remote image fails to load.
export function Img({ src, alt = '', className = '' }: { src: string; alt?: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <img
      className={`img ${failed ? 'img--failed' : ''} ${className}`}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  )
}
