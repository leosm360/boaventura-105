import React from 'react';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

/**
 * Logo oficial Boaventura 105 Terraplanagem.
 * Usa mix-blend-multiply em superfícies claras para integração 100% transparente.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  tone = 'dark',
  size = 'md',
  className = '',
}) => {
  const heightClasses = {
    sm: 'h-10 sm:h-11',
    md: 'h-11 sm:h-12',
    lg: 'h-16 sm:h-20',
  };

  if (tone === 'light') {
    return (
      <div
        className={`inline-flex items-center px-3 py-1.5 rounded-xl bg-white shadow-sm select-none ${className}`}
      >
        <img
          src="./images/logo-boaventura.jpg"
          alt="Boaventura 105 Terraplanagem"
          className={`${heightClasses[size]} w-auto object-contain`}
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src="./images/logo-boaventura.jpg"
        alt="Boaventura 105 Terraplanagem"
        className={`${heightClasses[size]} w-auto object-contain mix-blend-multiply`}
      />
    </div>
  );
};
