import React from 'react';

// A dark square with the logo cut out, so the page gradient shows through it.
const LogoTile = ({ iconLogo, scale = 1, className = '', ...props }) => {
  const maskImage = `url('${iconLogo}'), linear-gradient(#fff, #fff)`;
  const maskSize = `${75 * scale}% ${75 * scale}%, 100% 100%`;

  return (
    <div
      {...props}
      className={`bg-[#10131f] ${className}`}
      style={{
        transform: 'translateZ(0)',
        maskImage,
        maskSize,
        maskPosition: 'center, center',
        maskRepeat: 'no-repeat, no-repeat',
        maskComposite: 'exclude',
        WebkitMaskImage: maskImage,
        WebkitMaskSize: maskSize,
        WebkitMaskPosition: 'center, center',
        WebkitMaskRepeat: 'no-repeat, no-repeat',
        WebkitMaskComposite: 'xor',
      }}
    />
  );
};

export default LogoTile;
