import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

/**
 * Windows 11 Fluent-style folder icons with distinctive badges matching the reference screenshot.
 */
export const FolderIcon: React.FC<{ variant?: 'plain' | 'about' | 'work' | 'projects' | 'skills' | 'contact' | 'social'; size?: number }> = ({
  variant = 'plain',
  size = 44,
}) => {
  const uid = React.useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`fb-${uid}`} x1="6" y1="9" x2="42" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE17D" />
          <stop offset="55%" stopColor="#F8C43A" />
          <stop offset="100%" stopColor="#E19A15" />
        </linearGradient>
        <linearGradient id={`ft-${uid}`} x1="6" y1="8" x2="24" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5BD33" />
          <stop offset="100%" stopColor="#DA9313" />
        </linearGradient>
      </defs>
      {/* Back tab */}
      <path
        d="M5 12.5C5 10.567 6.567 9 8.5 9H17.3C18.37 9 19.38 9.488 20.04 10.326L22.1 12.95H40.5C42.157 12.95 43.5 14.293 43.5 15.95V36.5C43.5 38.433 41.933 40 40 40H8C6.343 40 5 38.657 5 37V12.5Z"
        fill={`url(#ft-${uid})`}
      />
      {/* Subtle paper sheet peek */}
      <rect x="9" y="13.5" width="30" height="5" rx="1.5" fill="#FFFDF7" opacity="0.92" />
      {/* Front flap */}
      <rect x="4.5" y="16" width="39" height="24.5" rx="3.2" fill={`url(#fb-${uid})`} stroke="#D98F10" strokeOpacity="0.35" />
      <path d="M5 17.5C5 16.67 5.67 16 6.5 16H41.5C42.33 16 43 16.67 43 17.5V18.5H5V17.5Z" fill="#FFF4BD" opacity="0.55" />

      {variant === 'about' && (
        <g transform="translate(15, 20)">
          <circle cx="9" cy="5.5" r="3.6" fill="#1D6FA5" />
          <path d="M2.5 15.5C2.5 12.2 5.4 10 9 10C12.6 10 15.5 12.2 15.5 15.5" fill="#1D6FA5" />
        </g>
      )}
      {variant === 'work' && (
        <g transform="translate(14, 20.5)">
          <rect x="6" y="0" width="8" height="3.2" rx="1" stroke="#3D2B1F" strokeWidth="1.6" />
          <rect x="1.5" y="2.8" width="17" height="12" rx="2" fill="#3D2B1F" />
          <path d="M1.5 7.5H18.5" stroke="#F8C43A" strokeWidth="1.2" />
        </g>
      )}
      {variant === 'projects' && (
        <g transform="translate(13.5, 22)">
          <path d="M6 2L1.5 6.5L6 11" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 2L19.5 6.5L15 11" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 1L9 12" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {variant === 'skills' && (
        <g transform="translate(14.5, 20.5)">
          <path d="M9.5 1L18 5.2L9.5 9.4L1 5.2L9.5 1Z" fill="#1E293B" />
          <path d="M2 8.8L9.5 12.5L17 8.8" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 12.3L9.5 16L17 12.3" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {variant === 'contact' && (
        <g transform="translate(13.5, 20.5)">
          <rect x="1" y="2" width="19" height="13" rx="2" fill="#FFFFFF" stroke="#1D6FA5" strokeWidth="1.4" />
          <path d="M2 3.2L10.5 9.5L19 3.2" stroke="#1D6FA5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
};

export const WinStartIcon: React.FC<IconProps> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="win11-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#60CDFF" />
        <stop offset="100%" stopColor="#0078D4" />
      </linearGradient>
    </defs>
    <rect x="2.5" y="2.5" width="9" height="9" rx="1.2" fill="url(#win11-grad)" />
    <rect x="12.5" y="2.5" width="9" height="9" rx="1.2" fill="url(#win11-grad)" />
    <rect x="2.5" y="12.5" width="9" height="9" rx="1.2" fill="url(#win11-grad)" />
    <rect x="12.5" y="12.5" width="9" height="9" rx="1.2" fill="url(#win11-grad)" />
  </svg>
);

export const BrowserEdgeIcon: React.FC<IconProps> = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="edge-a" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#0369A1" />
      </linearGradient>
      <linearGradient id="edge-b" x1="3" y1="14" x2="18" y2="21" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#34D399" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="9.5" fill="url(#edge-a)" />
    <path d="M3.5 14.5C5.2 18.8 10.5 21 15.2 19.2C17.5 18.3 19.3 16.5 20.1 14.2C17.5 16.1 13.8 16.2 11.2 14.3C9.6 13.1 9.1 10.8 10.4 9.2C11.3 8.1 12.9 7.8 14.2 8.5C12.3 6.2 8.7 5.8 6.1 7.6C3.7 9.2 2.7 12.1 3.5 14.5Z" fill="url(#edge-b)" />
  </svg>
);

export const VSCodeIcon: React.FC<IconProps> = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M17.6 2.5L21.5 4.4V19.6L17.6 21.5L9.2 13.8L4.7 17.2L2.8 16.1V7.9L4.7 6.8L9.2 10.2L17.6 2.5Z" fill="#007ACC" />
    <path d="M17.6 2.5V21.5L21.5 19.6V4.4L17.6 2.5Z" fill="#1F9CF0" />
    <path d="M17.6 7.4L11.7 12L17.6 16.6V7.4Z" fill="#083B66" opacity="0.25" />
  </svg>
);

export const ThisPCIcon: React.FC<IconProps> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2.5" y="3.5" width="19" height="13.5" rx="2" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.2" />
    <rect x="4.5" y="5.5" width="15" height="9.5" rx="1" fill="#60A5FA" />
    <path d="M8.5 20.5H15.5M12 17V20.5" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SocialBrandIcon: React.FC<{
  brand: 'linkedin' | 'github' | 'instagram' | 'x' | 'reddit' | 'discord' | 'steam';
  size?: number;
}> = ({ brand, size = 56 }) => {
  const uid = React.useId().replace(/:/g, '');
  return (
    <div className="social-tile-icon" style={{ width: size, height: size }}>
      {brand === 'linkedin' && (
        <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden="true">
          <rect width="56" height="56" rx="12" fill="#0A66C2" />
          <path
            d="M16.8 22.5H21.8V39H16.8V22.5ZM19.3 14.5C20.9 14.5 22.2 15.8 22.2 17.4C22.2 19 20.9 20.3 19.3 20.3C17.7 20.3 16.4 19 16.4 17.4C16.4 15.8 17.7 14.5 19.3 14.5ZM25 22.5H29.8V24.8H29.9C30.6 23.5 32.3 22.1 34.8 22.1C40 22.1 41 25.5 41 30V39H36V31C36 29.1 35.9 26.6 33.3 26.6C30.6 26.6 30.2 28.7 30.2 30.9V39H25V22.5Z"
            fill="#FFFFFF"
          />
        </svg>
      )}
      {brand === 'github' && (
        <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden="true">
          <rect width="56" height="56" rx="12" fill="#161B22" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M28 11.5C18.88 11.5 11.5 18.88 11.5 28C11.5 35.3 16.23 41.48 22.78 43.66C23.6 43.81 23.9 43.31 23.9 42.88C23.9 42.49 23.89 41.46 23.88 40.1C19.29 41.1 18.32 37.89 18.32 37.89C17.57 35.99 16.49 35.48 16.49 35.48C15 34.46 16.61 34.48 16.61 34.48C18.26 34.6 19.13 36.18 19.13 36.18C20.6 38.7 22.98 37.97 23.92 37.55C24.07 36.49 24.5 35.76 24.97 35.35C21.31 34.93 17.46 33.52 17.46 27.19C17.46 25.39 18.1 23.92 19.16 22.76C18.99 22.34 18.42 20.67 19.32 18.4C19.32 18.4 20.71 17.96 23.86 20.09C25.18 19.72 26.59 19.54 28 19.53C29.41 19.54 30.82 19.72 32.14 20.09C35.29 17.96 36.68 18.4 36.68 18.4C37.58 20.67 37.01 22.34 36.84 22.76C37.9 23.92 38.54 25.39 38.54 27.19C38.54 33.53 34.68 34.93 31.01 35.34C31.6 35.85 32.12 36.85 32.12 38.39C32.12 40.6 32.1 42.38 32.1 42.88C32.1 43.31 32.4 43.82 33.23 43.66C39.77 41.48 44.5 35.3 44.5 28C44.5 18.88 37.12 11.5 28 11.5Z"
            fill="#FFFFFF"
          />
        </svg>
      )}
      {brand === 'instagram' && (
        <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden="true">
          <defs>
            <linearGradient id={`ig-${uid}`} x1="6" y1="50" x2="50" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F58529" />
              <stop offset="35%" stopColor="#DD2A7B" />
              <stop offset="70%" stopColor="#8134AF" />
              <stop offset="100%" stopColor="#515BD4" />
            </linearGradient>
          </defs>
          <rect width="56" height="56" rx="12" fill={`url(#ig-${uid})`} />
          <rect x="14" y="14" width="28" height="28" rx="8" stroke="#FFFFFF" strokeWidth="2.8" fill="none" />
          <circle cx="28" cy="28" r="6.8" stroke="#FFFFFF" strokeWidth="2.8" fill="none" />
          <circle cx="36.2" cy="19.8" r="1.9" fill="#FFFFFF" />
        </svg>
      )}
      {brand === 'x' && (
        <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden="true">
          <rect width="56" height="56" rx="12" fill="#0F1419" />
          <path
            d="M32.1 25.8L41.7 14.6H39.4L31.1 24.3L24.5 14.6H16.8L26.8 29.2L16.8 40.9H19.1L27.8 30.7L34.8 40.9H42.5L32.1 25.8ZM29 29.4L28 28L19.9 16.4H23.4L29.9 25.8L30.9 27.2L39.4 39.3H35.9L29 29.4Z"
            fill="#FFFFFF"
          />
        </svg>
      )}
      {brand === 'reddit' && (
        <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden="true">
          <rect width="56" height="56" rx="12" fill="#FF4500" />
          <circle cx="28" cy="30.5" r="12.5" fill="#FFFFFF" />
          <circle cx="17.5" cy="24.5" r="3" fill="#FFFFFF" />
          <circle cx="38.5" cy="24.5" r="3" fill="#FFFFFF" />
          <path d="M28 18L30.5 12.5L36 13.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="37.5" cy="14" r="2.2" fill="#FFFFFF" />
          <circle cx="23.2" cy="29.5" r="2.2" fill="#FF4500" />
          <circle cx="32.8" cy="29.5" r="2.2" fill="#FF4500" />
          <path d="M23 35.5C24.8 37.2 31.2 37.2 33 35.5" stroke="#FF4500" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      )}
      {brand === 'discord' && (
        <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden="true">
          <rect width="56" height="56" rx="12" fill="#5865F2" />
          <path
            d="M36.8 19.6C34.8 18.7 32.7 18 30.5 17.6C30.2 18.1 29.9 18.8 29.7 19.3C27.4 19 25.1 19 22.8 19.3C22.6 18.8 22.3 18.1 22 17.6C19.8 18 17.7 18.7 15.7 19.6C11.7 25.5 10.6 31.3 11.1 37C13.8 39 16.4 40.2 19 41C19.6 40.1 20.2 39.2 20.7 38.2C19.8 37.8 18.9 37.4 18.1 36.9C18.3 36.7 18.5 36.6 18.7 36.4C23.8 38.7 29.3 38.7 34.3 36.4C34.5 36.6 34.7 36.7 34.9 36.9C34.1 37.4 33.2 37.8 32.3 38.2C32.8 39.2 33.4 40.1 34 41C36.6 40.2 39.2 39 41.9 37C42.5 30.4 40.9 24.7 36.8 19.6ZM22.2 33.5C20.7 33.5 19.5 32.1 19.5 30.4C19.5 28.7 20.7 27.3 22.2 27.3C23.7 27.3 24.9 28.7 24.9 30.4C24.9 32.1 23.7 33.5 22.2 33.5ZM33.8 33.5C32.3 33.5 31.1 32.1 31.1 30.4C31.1 28.7 32.3 27.3 33.8 27.3C35.3 27.3 36.5 28.7 36.5 30.4C36.5 32.1 35.3 33.5 33.8 33.5Z"
            fill="#FFFFFF"
          />
        </svg>
      )}
      {brand === 'steam' && (
        <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden="true">
          <defs>
            <linearGradient id={`st-${uid}`} x1="28" y1="0" x2="28" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#122B4E" />
              <stop offset="100%" stopColor="#155D96" />
            </linearGradient>
          </defs>
          <rect width="56" height="56" rx="12" fill={`url(#st-${uid})`} />
          <circle cx="34.5" cy="21.5" r="7.5" stroke="#FFFFFF" strokeWidth="2.8" fill="none" />
          <circle cx="34.5" cy="21.5" r="3.5" fill="#FFFFFF" />
          <path d="M29 26.8L22.5 34.5" stroke="#FFFFFF" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="20.5" cy="36.5" r="5.5" stroke="#FFFFFF" strokeWidth="2.6" fill="#155D96" />
          <circle cx="20.5" cy="36.5" r="2.6" fill="#FFFFFF" />
          <path d="M10 30L18.5 34.5" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
        </svg>
      )}
      {/* Windows shortcut arrow badge in bottom-left */}
      <span className="shortcut-badge" aria-hidden="true">
        <svg viewBox="0 0 14 14" width="12" height="12">
          <rect x="0.5" y="0.5" width="13" height="13" rx="2.5" fill="#FFFFFF" stroke="#CBD5E1" />
          <path d="M4 10L9.5 4.5M9.5 4.5H5.5M9.5 4.5V8.5" stroke="#0F4C81" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </span>
    </div>
  );
};
