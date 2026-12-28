import React from 'react';

interface JollyRogerProps {
  className?: string;
}

/** A generic straw-hat skull mark drawn for this interface — no official artwork. */
export const JollyRoger: React.FC<JollyRogerProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
    <g stroke="#14100C" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="32" cy="40" r="13" fill="#F7EEDB" />
      <rect x="26" y="48" width="12" height="8" rx="2" fill="#F7EEDB" />
      <ellipse cx="27" cy="38" rx="2.6" ry="3.4" fill="#14100C" stroke="none" />
      <ellipse cx="37" cy="38" rx="2.6" ry="3.4" fill="#14100C" stroke="none" />
      <path d="M32 43l-2.4 3.4h4.8z" fill="#14100C" stroke="none" />
      <path d="M28.5 49.5v5M32 49.5v5M35.5 49.5v5" strokeWidth="1.8" />
      <path d="M12 26c1-11 9-18 20-18s19 7 20 18z" fill="#E7B33C" />
      <ellipse cx="32" cy="26" rx="25" ry="6" fill="#E7B33C" />
      <path d="M14 20q18 4.4 36 0v4q-18 4.4-36 0z" fill="#C1121F" />
    </g>
  </svg>
);

export default JollyRoger;
