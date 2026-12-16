import { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  aspectClassName = 'aspect-[16/10]',
  fallbackTitle = 'EP Therapy Clinic',
}: ClinicImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#101B2D] ${aspectClassName} ${containerClassName}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ${className}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#101B2D] via-[#172844] to-[#224EA2] p-6 text-center text-white">
          <span className="font-display text-sm font-semibold tracking-wide text-[#9FC2EC]">
            EP Therapy Clinic
          </span>
          <p className="mt-2 max-w-xs text-sm text-white/90">{fallbackTitle}</p>
        </div>
      )}
    </div>
  );
}
