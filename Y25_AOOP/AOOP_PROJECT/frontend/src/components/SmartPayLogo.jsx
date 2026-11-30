import React from 'react';

export const SmartPayLogo = ({
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  // Dimension presets
  const heightClasses = {
    sm: 'h-8',
    md: 'h-11',
    lg: 'h-16',
    xl: 'h-24',
  }[size] || 'h-11';

  return (
    <div className={`inline-flex flex-col items-start ${className}`}>
      {/* Official SmartPay 3D Ribbon Logo uploaded by User */}
      <div className="relative flex items-center justify-center rounded-xl overflow-hidden bg-white dark:bg-white/95 px-2 py-1 shadow-xs border border-slate-100 dark:border-white/10">
        <img
          src="/smartpay-logo.png"
          alt="SmartPay – Digital Wallet Solutions"
          className={`${heightClasses} w-auto object-contain select-none`}
          loading="eager"
        />
      </div>
    </div>
  );
};

export const SmartPayIcon = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  }[size] || 'w-9 h-9';

  return (
    <div className={`rounded-xl overflow-hidden bg-white p-1 shadow-sm flex items-center justify-center shrink-0 ${sizeClasses} ${className}`}>
      <img
        src="/smartpay-logo.png"
        alt="SmartPay Emblem"
        className="w-full h-full object-cover object-top"
      />
    </div>
  );
};
