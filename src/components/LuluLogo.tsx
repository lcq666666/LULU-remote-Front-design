import React from 'react';

interface LuluLogoProps {
  size?: number;
  className?: string;
}

export const LuluLogo: React.FC<LuluLogoProps> = ({ size = 20, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1.5"
        y="1.5"
        width="21"
        height="21"
        rx="5"
        className="fill-[#2563EB]/15 stroke-[#2563EB]/45 dark:fill-[#1F2A40] dark:stroke-[#3B82F6]/45"
        strokeWidth="1.25"
      />
      <path
        d="M6.5 16.5L10.2 10.6L13.1 14.2L15.1 11.7L17.5 16.5H6.5Z"
        className="fill-[#2563EB] dark:fill-[#60A5FA]"
      />
      <circle cx="15.75" cy="8.25" r="1.45" className="fill-[#3B82F6] dark:fill-[#93C5FD]" />
    </svg>
  );
};
