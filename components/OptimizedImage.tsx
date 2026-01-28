import React, { useState, useEffect } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({ src, alt, className = "", priority = false }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Skeleton Loader Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 shimmer z-0" />
      )}
      
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`w-full h-full object-cover img-fade-in ${isLoaded ? 'loaded' : ''} ${className}`}
        style={{ 
            fetchPriority: priority ? "high" : "auto",
            position: isLoaded ? 'relative' : 'absolute' 
        } as any}
      />
    </div>
  );
};

export default OptimizedImage;