import React, { useState } from 'react';

interface ImageWithSkeletonProps {
    src: string;
    alt: string;
    className: string;
}

const ImageWithSkeleton: React.FC<ImageWithSkeletonProps> = ({ src, alt, className }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div className={`relative ${className}`}>
            {!isLoaded && (
                <div className={`absolute inset-0 animate-shimmer ${className}`}></div>
            )}
            <img
                src={src}
                alt={alt}
                className={`transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${className}`}
                onLoad={() => setIsLoaded(true)}
                loading="lazy"
            />
        </div>
    );
};

export default ImageWithSkeleton;