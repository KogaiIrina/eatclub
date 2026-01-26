'use client';

import Image, { ImageProps } from 'next/image';
import { useState, useEffect } from 'react';
import fallbackImage from './img/eatclub-fallback.png';

interface Props extends Omit<ImageProps, 'src'> {
  src: string;
  fallbackSrc?: string | typeof fallbackImage;
}

export default function RestaurantImage({ src, fallbackSrc = fallbackImage, alt, ...props }: Props) {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      onError={() => {
        setImgSrc(typeof fallbackSrc === 'string' ? fallbackSrc : fallbackSrc.src);
      }}
    />
  );
}
