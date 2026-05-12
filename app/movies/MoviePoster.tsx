'use client'

import { useState } from 'react'

interface MoviePosterProps {
  src: string
  alt: string
  className?: string
}

export default function MoviePoster({ src, alt, className }: MoviePosterProps) {
  const [error, setError] = useState(false)

  const placeholder = 'https://via.placeholder.com/300x450?text=Poster+No+Disponible'
  
  const imageSrc = (src === 'N/A' || error) ? placeholder : src

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  )
}
