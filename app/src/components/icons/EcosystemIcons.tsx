import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };

export function AppGridIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.333"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <rect x="2.25" y="2.25" width="4.25" height="4.25" rx="1" />
        <rect x="9.5" y="2.25" width="4.25" height="4.25" rx="1" />
        <rect x="2.25" y="9.5" width="4.25" height="4.25" rx="1" />
        <rect x="9.5" y="9.5" width="4.25" height="4.25" rx="1" />
      </g>
    </svg>
  );
}

export function BookOpenTextIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.333"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <path d="M8 4 C6.5 3 4.5 2.75 2 2.75 V12.25 C4.5 12.25 6.5 12.5 8 13.5 C9.5 12.5 11.5 12.25 14 12.25 V2.75 C11.5 2.75 9.5 3 8 4 Z" />
        <line x1="4.25" y1="6.5" x2="6.5" y2="6.5" />
        <line x1="4.25" y1="9.5" x2="6.5" y2="9.5" />
        <line x1="9.5" y1="6.5" x2="11.75" y2="6.5" />
        <line x1="9.5" y1="9.5" x2="11.75" y2="9.5" />
      </g>
    </svg>
  );
}

export function ClockIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.333"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <circle cx="8" cy="8" r="6" />
        <path d="M8 4.75 L8 8 L10.5 9.5" />
      </g>
    </svg>
  );
}

export function ExternalLinkIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <path d="M7 2.75 L4.75 2.75 C3.645 2.75 2.75 3.645 2.75 4.75 L2.75 11.25 C2.75 12.355 3.645 13.25 4.75 13.25 L11.25 13.25 C12.355 13.25 13.25 12.355 13.25 11.25 L13.25 9" />
        <line x1="7.5" y1="8.5" x2="13.25" y2="2.75" />
        <path d="M9.25 2.75 L13.25 2.75 L13.25 6.75" />
      </g>
    </svg>
  );
}
