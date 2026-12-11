import React from 'react';
import { Link } from 'react-router-dom';

interface ArrowLinkProps {
  to?: string;
  onClick?: () => void;
  label: string;
  className?: string;
  inverted?: boolean;
}

export const ArrowLink: React.FC<ArrowLinkProps> = ({
  to,
  onClick,
  label,
  className = '',
  inverted = false,
}) => {
  const colorClass = inverted ? 'text-[#F7F3EC]' : 'text-[#141311]';
  const lineColor = inverted ? 'bg-[#F7F3EC]' : 'bg-[#141311]';

  const inner = (
    <span
      className={`group inline-flex items-center gap-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] ${colorClass} ${className}`}
    >
      <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
        {label}
      </span>
      <span className="relative inline-flex items-center">
        <span
          className={`block h-[1px] w-12 sm:w-16 ${lineColor} transition-all duration-500 ease-out group-hover:w-24`}
        />
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          aria-hidden="true"
          className="-ml-1.5 transition-transform duration-500 ease-out group-hover:translate-x-1"
        >
          <path
            d="M1 1.5L6.5 5L1 8.5"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="square"
          />
        </svg>
      </span>
    </span>
  );

  if (to) {
    return (
      <Link to={to} className="inline-block focus-visible:outline-offset-4">
        {inner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-block cursor-pointer focus-visible:outline-offset-4"
    >
      {inner}
    </button>
  );
};
