import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE_EDITORIAL } from '../../lib/motion';

interface EditorialImageProps {
  src: string;
  secondarySrc?: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  revealOnScroll?: boolean;
  objectPosition?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  secondarySrc,
  alt,
  aspectClass = 'aspect-[4/5]',
  className = '',
  imgClassName = '',
  priority = false,
  revealOnScroll = true,
  objectPosition = 'object-center',
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const imageContent = (
    <div
      className={`relative overflow-hidden bg-[#EAE3D7] ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setIsLoaded(true)}
        className={`h-full w-full object-cover ${objectPosition} transition-all duration-700 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${secondarySrc ? 'group-hover:opacity-0 group-hover:scale-[1.03]' : 'group-hover:scale-[1.03]'} ${imgClassName}`}
      />
      {secondarySrc && (
        <img
          src={secondarySrc}
          alt={`${alt} alternate detail`}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover ${objectPosition} opacity-0 scale-[1.03] transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100 ${imgClassName}`}
        />
      )}
    </div>
  );

  if (!revealOnScroll) {
    return imageContent;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(5% 0% 5% 0%)', opacity: 0.7 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
    >
      {imageContent}
    </motion.div>
  );
};
