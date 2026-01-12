'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProjectImageProps {
  image: string;
  alt: string;
  index: number;
  totalImages: number;
  category: 'mosque' | 'school' | 'community' | 'housing';
}

export function ProjectImage({ image, alt, index, totalImages, category }: ProjectImageProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={`${index === 0 && totalImages > 2 ? 'md:col-span-2' : ''} aspect-video relative overflow-hidden rounded-xl`}
    >
      {!imageError ? (
        <Image
          src={image}
          alt={alt}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="flex items-center justify-center h-full bg-gradient-to-br from-primary-green to-secondary-blue text-white">
          <div className="text-6xl">
            {category === 'mosque' && '🕌'}
            {category === 'school' && '🏫'}
            {category === 'community' && '🏘️'}
          </div>
        </div>
      )}
    </div>
  );
}
